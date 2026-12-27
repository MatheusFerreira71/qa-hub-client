// Gera tokens.css a partir de tokens.json. Uso: node design-system/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const dir = new URL('./', import.meta.url);
const t = JSON.parse(readFileSync(new URL('tokens.json', dir), 'utf8'));
const flat = (o, p = []) => Object.entries(o).flatMap(([k, v]) =>
  k.startsWith('$') ? [] : v && v.$value !== undefined ? [[[...p, k].join('.'), v]] : flat(v, [...p, k]));
const cssName = n => '--' + n.replaceAll('.', '-');
const val = v => typeof v === 'string' ? v.replace(/\{([^}]+)\}/g, (_, r) => `var(${cssName(r)})`) : v;
const base = flat(t.base), light = flat(t.semantic.light), dark = flat(t.semantic.dark);
const names = new Set(base.map(([n]) => n));
for (const [n, v] of [...light, ...dark]) {
  const ref = /^\{(.+)\}$/.exec(v.$value)?.[1];
  if (!ref || !names.has(ref)) throw new Error(`${n} aponta para um token inexistente: ${v.$value}`);
}
if (light.map(x => x[0]).sort().join() !== dark.map(x => x[0]).sort().join()) throw new Error('light e dark têm tokens diferentes');
const line = ([n, v]) => v.$type === 'typography'
  ? `  ${cssName(n)}: ${v.$value.fontWeight} ${v.$value.fontSize}/${v.$value.lineHeight} ${v.$value.fontFamily};`
  : `  ${cssName(n)}: ${val(v.$value)};`;
writeFileSync(new URL('tokens.css', dir), `/* Gerado por build.mjs a partir de tokens.json. Não edite à mão. */
:root {
${base.map(line).join('\n')}
}

:root, [data-theme="light"] {
  color-scheme: light;
${light.map(line).join('\n')}
}

[data-theme="dark"] {
  color-scheme: dark;
${dark.map(line).join('\n')}
}
`);
console.log(`tokens.css: ${base.length} base, ${light.length} semânticos por tema`);

// Dados da página de consulta (index.html abre direto do disco, sem servidor)
const icons = JSON.parse(readFileSync(new URL('icons.json', dir), 'utf8'));
const pack = a => a.map(([n, v]) => ({ name: n, type: v.$type, value: v.$value }));
writeFileSync(new URL('preview-data.js', dir),
  '// Gerado por build.mjs. Não edite à mão.\nwindow.QAHUB = ' + JSON.stringify({ base: pack(base), light: pack(light), dark: pack(dark), icons }) + ';\n');

// Contraste mínimo: 4,5:1 para texto e 3:1 para ícones de ação
const hex = Object.fromEntries(base.filter(([, v]) => v.$type === 'color').map(([n, v]) => [n, v.$value]));
const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
  .map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [
  ...['bg.canvas', 'bg.surface', 'bg.subtle', 'bg.hover'].flatMap(b => ['text.primary', 'text.secondary'].map(f => [f, b, 4.5])),
  ['text.placeholder', 'bg.subtle', 4.5], ['status.error.text', 'bg.surface', 4.5], ['action.primary.text', 'action.primary.bg', 4.5], ['action.primary.text', 'action.primary.hover', 4.5],
  ['nav.active.text', 'nav.active.bg', 4.5], ...['success', 'neutral', 'info', 'warning', 'error'].map(s => [`status.${s}.text`, `status.${s}.bg`, 4.5]),
  // Descrição do Radio Card marcado
  ...['nav.active.bg', 'status.error.bg', 'status.warning.bg'].map(b => ['text.secondary', b, 4.5]),
  // Cores do Code Editor. Nas linhas com erro, o verde fica em 4,49:1 no light, e o CSS usa text.primary nesse caso
  ...['info', 'success', 'warning'].map(s => [`status.${s}.text`, 'bg.subtle', 4.5]), ...['status.info.text', 'status.warning.text', 'text.primary'].map(f => [f, 'status.error.bg', 4.5]),
  ...['bg.surface', 'bg.hover'].flatMap(b => ['action.run', 'action.approve', 'action.reject', 'icon.default'].map(f => [f, b, 3])),
  ['icon.brand', 'bg.brand', 3], ['avatar.icon', 'avatar.bg', 3], ['border.focus', 'bg.canvas', 3], ['border.focus', 'bg.surface', 3],
];
let bad = 0, low = 99;
for (const [mode, set] of [['light', light], ['dark', dark]]) {
  const m = Object.fromEntries(set.map(([n, v]) => [n, hex[v.$value.slice(1, -1)]]));
  for (const [f, b, min] of pairs) {
    const r = ratio(m[f], m[b]);
    if (min === 4.5) low = Math.min(low, r);
    if (r < min) { bad++; console.error(`contraste baixo (${mode}): ${f} em ${b} = ${r.toFixed(2)}, mínimo ${min}`); }
  }
}
console.log(`contraste: ${pairs.length * 2} pares, ${bad} abaixo do mínimo, menor texto ${low.toFixed(2)}`);
if (bad) process.exitCode = 1;
