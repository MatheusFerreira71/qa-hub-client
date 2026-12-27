# qa-hub-client

Aplicativo desktop do QAHub, em Electron, só para Windows por enquanto. Também guarda o design system.

As regras do produto, o vocabulário e a segurança da execução local estão no `CLAUDE.md` do repo [QAHub](https://github.com/MatheusFerreira71/QAHub/blob/main/CLAUDE.md).
No ambiente local, ele fica na pasta acima do checkout principal. Leia-o antes de implementar qualquer tela ou regra.

## Situação

O código do aplicativo ainda não começou: não há `package.json`, testes, hooks nem pipeline. O framework de interface do renderer ainda não foi escolhido. Não assuma um, pergunte.

Atualize este arquivo quando o app for criado, com a stack, os comandos e as convenções de código.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `design-system/` | Tokens, ícones e CSS de referência, copiados do Penpot |

## Comandos

| Comando | O que faz |
|---|---|
| `node design-system/build.mjs` | Gera `tokens.css` e `preview-data.js` e valida os tokens e o contraste |

Para consultar os componentes, abra `design-system/index.html` no navegador.

## Interface

- Leia `design-system/README.md` antes de criar interface.
- Nos componentes, use só tokens semânticos, como `var(--text-primary)`. Não use hexadecimal.
- Não edite `tokens.css` nem `preview-data.js` à mão. Altere `tokens.json` ou `icons.json` e rode o comando acima.
- Toda tela funciona nos temas light e dark.
- Se uma tela ou estado não existir no design, pergunte antes de inventar.

## Processos do Electron

- O processo main controla o Docker. O renderer só exibe a interface e fala com o main por IPC.
- Mantenha `contextIsolation` ligado e `nodeIntegration` desligado. O preload expõe só as ações necessárias, nunca o `ipcRenderer` inteiro.
- O main valida tudo o que chega por IPC, porque o renderer não é confiável.
- Chame o Docker com `spawn` ou `execFile` e argumentos em array. Nunca use `exec` nem `shell: true`.

## Git

Siga o [fluxo Git do QAHub](https://github.com/MatheusFerreira71/QAHub/blob/main/docs/fluxo-git.md). Ele prevalece sobre skills de Git. O que mais importa aqui:

- PR para a `develop`, com merge commit. `main` e `develop` são protegidas no GitHub.
- Trabalhe em uma worktree em `../qa-hub-client.worktrees/<nome>`, criada da `origin/develop`.
- Commit, push e PR só quando o usuário pedir.
- A versão estável vira um instalador que se atualiza sozinho na máquina das pessoas. Não dá para voltar uma versão publicada, só lançar outra maior.
- Atualização de segurança do Electron ou de outra dependência é `fix(deps)`. Com `chore` ou `build`, ela não gera versão e não chega aos usuários.
- Os tipos da API vêm do pacote de contrato do `qa-hub-server`. Não os declare à mão, e não leve uma versão `-rc` do pacote para a `main`.
