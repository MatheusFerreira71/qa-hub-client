# Design system do QAHub

Cópia local dos tokens e componentes do arquivo **QA Hub** no Penpot, que é a fonte da verdade.
Para consultar visualmente, abra `index.html` no navegador. Ela tem um botão para trocar o tema.

| Arquivo | Conteúdo | Editar à mão? |
|---|---|---|
| `tokens.json` | Valores dos tokens, copiados do Penpot | Sim, quando o Penpot mudar |
| `icons.json` | Traçados dos 26 ícones (Phosphor) | Sim |
| `components.css` | CSS de referência dos componentes | Sim |
| `index.html` | Página de consulta | Sim |
| `build.mjs` | Gera os dois arquivos abaixo e valida os tokens | Sim |
| `tokens.css` | Variáveis CSS dos temas light e dark | Não, é gerado |
| `preview-data.js` | Dados da página de consulta | Não, é gerado |

## Atualizar os tokens

1. Altere o valor em `tokens.json`.
2. Rode `node design-system/build.mjs` na raiz do repositório.

O comando para com erro se um token semântico apontar para um token base inexistente ou se os temas tiverem nomes diferentes.
Ele também termina com erro se algum par conferido ficar abaixo de 4,5:1 para texto ou 3:1 para ícone e foco.

## Usar os tokens

Há duas camadas:

- **Base:** valores fixos, como `brand.primary.500` e `spacing.md`.
- **Semânticos:** a função da cor, como `text.primary` e `status.error.bg`. Mudam com o tema.

Nos componentes, use só cores semânticas. A exceção é o símbolo do logo, que usa `brand.primary.500` nos dois temas.

O nome em CSS troca pontos por hifens: `text.primary` vira `var(--text-primary)`.
Tipografia é um valor de `font` completo: `font: var(--body-md)`.

O tema vem do atributo `data-theme` no `<html>`, com `light` ou `dark`. Sem o atributo, vale o light.

As fontes Inter e JetBrains Mono (só no Code Editor, token `code`) não estão incluídas aqui. O app precisa empacotá-las. Sem elas, o navegador usa as fontes do sistema.

## Componentes

| Componente | Classe | Variações e regras |
|---|---|---|
| Action Button | `.btn .btn-action` | Ação principal da página. Texto escuro sobre o verde, nunca branco. Loading: `aria-busy="true"` e ícone `circle-notch`; bloqueie o clique no código |
| Botão bloqueado | `.btn[aria-disabled="true"]` | Quando o motivo está na tela, como "Liberar para teste" sem Docker Compose. Mantém o foco, aponta para o motivo com `aria-describedby`, e o código ignora o clique |
| Secondary Button | `.btn .btn-secondary` | Ações de apoio, como "Mais Filtros" |
| Danger Button | `.btn .btn-danger` | Ação que tira o acesso de alguém ou descarta dados, como "Inativar conta" e "Sim, descartar". Só age depois de uma confirmação. Loading igual ao Action Button |
| Icon Button | `.btn-icon` | 32 px. Cores: `.run`, `.approve`, `.reject`, `.remove`. Exige `aria-label` |
| Badge | `.badge[data-tone]` | Tons na tabela abaixo |
| Avatar | `.avatar`, `.avatar.md`, `.avatar.lg` | 32, 48 e 96 px. Aceita `img` no lugar do ícone |
| Search Input | `.search` | Campo com ícone. Exige rótulo acessível |
| Text Field | `.field` | Rótulo sempre visível. Erro: `aria-invalid="true"` no input e texto em `.message`. Aceita Icon Button à direita |
| Alert | `.alert` | Error (padrão): erro do formulário inteiro, com `role="alert"` quando aparecer. Success: `data-type="success"`, com `role="status"`. Warning: `data-type="warning"`, para algo que falta mas não impede salvar, e para o efeito de uma ação dentro do Confirm Dialog. Info: `data-type="info"`, com `role="status"`, para algo que está acontecendo e não pede ação, como "Ana Souza está testando este chamado." Pode ter título em `b`, Link, Copy Field e Thumbnails |
| Compose Errors | `.alert` | Alert Error com título, uma linha por problema e o número da linha. No modo Arquivo, inclui o Link "Corrigir no texto" |
| Read Field | `.read-field` | Rótulo e valor só para leitura, em texto ou Badge. Use no lugar de um campo desabilitado quando a pessoa não pode editar |
| Password Rule | `.rules .rule` | Uma linha por regra da senha. Estados: Pending (sem atributo), Met e Error (`data-state`). O estado precisa de texto acessível, não só do ícone |
| Link | `.link` | Ação secundária em texto, como "Esqueci minha senha" |
| Text Area | `.field .control.area` | Texto de apoio e contador em `.helper`. No Penpot, o texto digitado fica na camada `Value`, oculta quando o campo está vazio |
| Select | `.select` | 260 px |
| Tab | `.tabs`, `.tab` | `role="tab"` e `aria-selected`. Contador em `.count`. Aba com erro mostra o ícone `x-circle` com texto acessível |
| Segmented Toggle | `.segmented` | Troca entre duas formas de preencher a mesma coisa. É um `fieldset` com radios |
| Empty State | `.empty-state` | Lista vazia: o que falta e o botão para resolver |
| Participant Header e Participant Line | `.tr.participant` | Foto, nome e e-mail em `.person`, perfil e remover. O `aria-label` do botão diz o nome da pessoa |
| Pagination | `.pagination` | Página atual com `aria-current="page"`. Setas desabilitadas na primeira e na última. Em tabela, fica dentro do card, depois da última linha. Em lista de cards, usa `class="card pagination"`, abaixo deles. Com uma página só, continua visível, com as duas setas desabilitadas. Com mais de 7 páginas, mostra a primeira, as vizinhas da atual e a última, com "…" nos saltos |
| Add User Dialog | `.dialog.add-user` | Busca por e-mail (`role="combobox"`) com a lista em `.options`. Quem já está no projeto aparece com `aria-disabled`. Escolhidos em `.selected-users` |
| File Card | `.file-card` | Arquivo anexado, com trocar e remover. Erro: `data-state="error"` |
| Copy Field | `.copy-field` | Valor só para leitura com o botão "Copiar" ao lado, em `code`. Depois de copiar, o botão mostra `check` e "Copiado" por 2 segundos. Oculto: `.hidden-value` com pontos e os 4 últimos caracteres, e texto acessível |
| Notice Header e Notice Line | `.notices`, `.tr.notice` | Últimos 5 avisos da pipeline: chamado, serviços, recebido e resultado. Recusado mostra o motivo em `.reason`. Aviso sem assinatura válida aparece como "Não identificado", sem nenhum dado que veio nele |
| Services Card | `.services` | Serviços e imagens lidos do Docker Compose |
| Code Editor | `.code-editor` | Texto colorido com um `textarea` transparente por cima. Linhas com problema em `.bad`. Tab recua a linha; Esc e depois Tab saem do editor |
| Radio Card | `.radio-card` | Escolha entre poucas opções, como o perfil. Use `fieldset` e `legend` no grupo. Para escolher o resultado do teste, `data-tone` com `success`, `error` ou `warning` pinta a opção marcada com a cor do resultado. Opção que não vale agora fica com `disabled`, e a descrição diz o motivo |
| Photo Picker | `.photo-picker` | Foto com selo de câmera. Empty: "Adicionar foto". Filled: "Trocar foto" e Link "Remover foto" |
| Dropzone | `.dropzone` | É um botão: aceita arrastar, clique e teclado. Estados em `data-state`: `dragging` e `error`, com o texto em `.message`. Compact: `.compact`, com 104 px e sem ícone, para imagens dentro de uma janela |
| Photo Dialog | `.dialog` | Use `<dialog>` com `showModal()`, que prende o foco e fecha com Esc. Fundo com `bg.overlay`. Botões em `.form-actions` |
| Confirm Dialog | `.dialog` | Pergunta no título e "Não" com o foco inicial. "Não", x e Esc só fecham. Durante o envio, a janela não fecha; o erro aparece dentro dela. Se a ação mexe em chamados ou testes de alguém, um Alert Warning acima do texto diz quantos |
| Access Card | `.card .access` | Ações do Admin sobre a conta. Ativo: redefinir senha e inativar. Inativo: só reativar. Também mostra a situação do projeto: arquivar ou reativar |
| Filters Card | `.card .filters` | Completo no Dashboard, só busca em Projetos e Usuários |
| Project Card | `.card .project` | Descrição com até três linhas |
| User Card | `.card .user` | E-mail longo recebe reticências e o texto completo no `title` |
| Table Header e Table Line | `.tr.th`, `.tr` | Compartilham a mesma grade |
| Ticket Facts | `.card .facts` | Status, projeto, autor e responsável do chamado, em Read Fields |
| Ticket Service Header e Ticket Service Line | `.tr.service` | Um serviço da rodada: nome, commit e branch, tag e endereço da imagem, recebido. Nome pode ter o Badge "Versão nova" ou o texto "Sem mudança, da rodada 1". Serviço que falta no arquivo leva "Falta no Docker Compose", com `data-tone="warning"` no `small`. Textos cortados têm o valor inteiro no `title`. O rodapé `.stable` lista o que sobe na versão estável |
| Run Card | `.card .run` | O sistema na máquina de quem testa. Título com Badge, frase curta e botões em `.panel-head`, com `role="status"` no título. O motivo da falha fica em `.why`: Alert Error que diz se o serviço faz parte do chamado e, se houver, o Log Block. Só aparece para quem está testando |
| Run Service Header e Run Service Line | `.tr.run-service` | Serviço, situação, endereço e o Link "Abrir", só com o serviço no ar. Situação em `.state`: cor em `data-tone` e ícone; `data-busy` gira o ícone. "Aguardando" não tem ícone. Serviço sem porta mostra "Sem endereço" |
| Log Block | `.log` | Últimas linhas do serviço que falhou, em `code`. O `pre` rola e recebe foco pelo teclado. O log é texto não confiável: nunca o insira como HTML |
| Result Dialog | `.dialog.result` | Registrar resultado: 560 px, três Radio Cards com tom e os campos da opção marcada. O corpo rola e o rodapé fica à vista. Sem sistema no ar, abre em Problema de ambiente com Aprovado bloqueado. Fechar antes de registrar mantém o que foi escrito. Durante o envio, tudo fica bloqueado; o erro aparece no topo da janela |
| Thumbnails | `.thumbs` | Imagens do motivo, 112 x 72. Na janela, cada uma tem um Icon Button para remover. No chamado, cada uma é um botão `.open` que amplia. O `aria-label` diz o nome do arquivo |
| Versions List | `.versions` | Serviço e commit de cada item da rodada, dentro do Confirm Dialog |
| Sidebar e Menu Item | `.sidebar`, `.menu` | Item atual marcado com `aria-current="page"` |
| Topbar | `.topbar` | Alternar tema, notificações e menu do usuário |
| Page Header | `.page-header` | Título, descrição e ação principal |

### Tom de cada badge

| Tom | Chamado | Situação | Perfil |
|---|---|---|---|
| `neutral` | Pendente | Inativo, Arquivado | Dev |
| `info` | Em andamento, Versão nova (serviço) | | QA |
| `success` | Aprovado | Ativo | |
| `error` | Reprovado | | |
| `warning` | Em preparação | | Admin |

**Conexão da pipeline:** Não conectada e Pausada são `neutral`, Aguardando aviso é `info`, Conectada é `success` e Com problema é `error`.
Nos avisos, Aceito é `success` e Recusado é `error`.

**Execução:** Subindo é `info`, No ar é `success`, Com problema e Falhou são `error` e Fora do ar é `neutral`.

### Ações da linha da tabela

| Execução | Ações visíveis |
|---|---|
| Em preparação, ou versão nova esperando liberação | "Conferir", só para Dev e Admin. O QA não vê ações |
| Parada | Iniciar, mais opções |
| Em execução por quem está vendo | Parar, aprovar, reprovar, mais opções |
| Nenhuma | Sem ações. É o caso de chamados aprovados e reprovados e do teste em andamento de outra pessoa |

Aprovar e reprovar abrem o Result Dialog com a opção já marcada.
Chamado que voltou por Problema de ambiente mostra o aviso em `.missing`, ao lado do projeto.

O hover muda só o fundo da linha. Ele não indica execução.

## Largura

- Sidebar com 256 px fixos. O conteúdo ocupa o restante.
- Tabela: ID 80, título flexível, status 124, responsável 108, ações 152.
- Serviços do chamado: serviço flexível, commit 176, imagem flexível (1,5 vez o serviço), recebido 96.
- Serviços do sistema em execução: serviço e situação flexíveis, endereço flexível (1,2 vez o serviço), abrir 88.
- Avisos da pipeline: chamado flexível (1,2 vez os serviços), serviços flexível, recebido 132, resultado 100.
- Participantes do projeto: usuário flexível, perfil 124, ações 80.
- Cards: colunas de no mínimo 320 px, quantas couberem. São 3 em uma janela de 1440 e 2 em uma de 1024.
  O Penpot mostra sempre 3 colunas, e em 1024 elas cortam texto.
