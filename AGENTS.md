# AGENTS.md — Loja CaraCore CSO

Clone local **canónico** (único): `D:\onedrive\dev\caracore-cso-releases`  
Remoto: https://github.com/chmulato/caracore-cso-releases  
Público: https://courier.caracore.com.br/

Esta pasta é a **loja única** das três frentes do CaraCore CSO:

| Frente | Oficina (não editar vitrine lá) | Status |
|--------|--------------------------------|--------|
| CSO Courier (Celular) | `D:\onedrive\dev\caracore-cso-quarkus` (mesma aplicação da Frotas) | PWA publicada em `https://cso.caracore.com.br/jornada/` · somente online · não tem canal de atualização próprio |
| Gestão de Frotas (Web) | `D:\onedrive\dev\caracore-cso-quarkus` | Em produção em cso.caracore.com.br · canal `cso` = `404 no_release` (sem pacote desktop publicado) |
| Gestão de Transportes (Desktop) | `D:\onedrive\dev\caracore-cso-transportes` | Release **`v1.0.2` publicada** em `chmulato/caracore-transporte-releases` (23/12/2026, somente Windows) · canal `transporte` = `200` / `3.003 B` / `version 1.0.2` / `mandatory false` · Virtual Tracker / alvo comercial **08/11/2028** |

Leituras de canal reexecutadas em **23/12/2026** por `curl` contra
`https://api.caracore.com.br/releases/<canal>/latest.json`.

## Estado (2026-12-23) — domínio `courier.caracore.com.br` e a vitrine das três frentes

- **Domínio:** `docs/CNAME` passou de `cso-transp.caracore.com.br` para
  `courier.caracore.com.br` (**23 B**, sem quebra de linha final), e a troca do domínio
  velho saiu em **15 arquivos / 57 ocorrências** rastreadas. Pós-guarda: **0** ocorrências
  em superfície ativa (`href`, `rel=canonical`, `og:url`, `<loc>`, `CNAME`, `robots.txt`);
  o que resta é prosa datada deste adendo e do `CHANGELOG.md`, que nomeia a migração. Os
  nomes de asset (`cso-transporte-1.0.x-*`, `cso-transportes-produto-v2.png`) e o nome da
  oficina (`caracore-cso-transportes`) não são domínio e foram preservados.
- **DNS e certificado — já resolvidos, medidos depois das 14:41Z de 23/12:** o domínio
  **está no ar**. `https://courier.caracore.com.br/` responde **200**; `nslookup` resolve para
  os IPs do Pages; a API do Pages devolve `cname: courier.caracore.com.br`,
  `https_enforced: true`, `status: built` e o último build é o commit **`e8bc779`**
  («Update CNAME», 32.316 ms). O hostname antigo `cso-transp.caracore.com.br` **não existe
  mais no DNS** (`NXDOMAIN`, `curl` devolve «Could not resolve host») — a frase «segue no ar
  com 200» que este adendo grafava antes da medição está **vencida**.
- **O que ficou para trás:** o commit `e8bc779` já está no `origin/master` e troca o mesmo
  `docs/CNAME` que este lote troca (conteúdo idêntico, sem quebra de linha final), então a
  `master` local está **1 atrás** e o `docs/CNAME` do trabalho é duplicata do que já subiu.
  O conteúdo publicado, porém, **é o anterior a este lote**: o corpo servido do `index.html`
  é **31.570 B** / `b8a252a85c6c…` == blob do `HEAD`, com **8** ocorrências do hostname morto
  e **0** do novo; `robots.txt` **1** velho, `sitemap.xml` **5** velhos e as três irmãs
  **7** velhas cada. Publicar este lote é o que fecha a brecha.
- **`docs/index.html` reescrito** (**41.127 B**): hero com QR Code da jornada
  (`assets/img/courier-qr-jornada.svg`, **18.721 B**, 423 `<rect>`, decodifica para
  `https://cso.caracore.com.br/jornada/`), seções `#courier`, `#jornada`, `#roadmap`
  (desktop 1.0.2) e `#frotas` (produto avulso, cartão secundário), JSON-LD com **5** nós
  (`@graph`), um único `<h1>`, **15** ocorrências de `1.0.2` e **0** de `1.0.0`. Os âncoras
  de entrada das irmãs (`#dores`, `#jornada`, `#planos`, `#roadmap`) foram preservados.
- **Menu compartilhado** das três irmãs (`canal-feedback.html`, `disponibilidade.html`,
  `tecnologia.html`) alinhado por regra de linha exata, **5** regras × **1** ocorrência cada,
  com a linha «Disponibilidade» intacta pelo `aria-current` próprio da página.
- **CTA principal** = `https://cso.caracore.com.br/jornada/` («Abrir no celular»). A
  secundária é a mídia Windows 1.0.2; **nenhum** link de `1.0.0`/`1.0.1` como versão atual.
- **Overflow horizontal fechado por medida.** A seção `#courier` de `tecnologia.html` estourava
  a tela: `<li class="flex">` em `grid` herda `min-width: auto` e o token `<code>` sem espaço
  forcejava o trilho a **667 px** em viewport de 390 px (**+326** de excesso, **11** ofensores).
  O remédio são **três** regras novas em `docs/assets/css/cso-theme.css`
  (`li.flex{min-width:0}`, `li.flex code{overflow-wrap:anywhere}`, `li.flex > span{min-width:0}`)
  mais o texto dos **8** `<li>` da seção em `<span>` — o item flex anônimo não se endereça por
  CSS. **Cada regra sozinha não muda nada**; `min-width:0` isolado e `overflow-wrap` isolado
  ficaram em +326. Depois: **excesso 0** nas **16** células de **4** páginas × **320/390/768/1280**,
  **0** ofensores fora de contêiner com rolagem e **0** imagem quebrada (Chromium headless,
  bancada local, página rolarada antes de medir).
- **QR do herói provado**: `courier-qr-jornada.svg` (**18.721 B**, **423** `<rect>`: **422**
  módulos + fundo) rasterizado 1:1 e decodificado por `jsQR` para
  `https://cso.caracore.com.br/jornada/` — bate.
- **Fatos da 1.0.2 medidos na fonte** (`gh api` da release `v1.0.2`, publicada
  `2026-12-23T12:41:30Z`, `draft false`, `prerelease false`): **5** assets — `.exe`
  **103.520.256 B**, `.msi` **102.925.674 B**, `SHA256SUMS.txt` **204 B** (duas linhas),
  `transporte-manifest.json` **1.353 B** e `transporte-manifest-mandatory.json` **1.352 B**.
  **Não há** `.sig`, `.zip`, `.deb`, `.rpm` nem macOS. Os envelopes são Ed25519,
  `key_id` `cso-transporte-release-2026-a`, e o slot `windows-setup` nomeia o `.msi`;
  o canal achatado serve o `.exe`. Java embutido: `jlink` **25.0.3**, 15 módulos,
  **57.208.258 B**. Portão do corte: **1.025** testes em **126** classes, sem falhas.
- **PWA do Courier medido no ar:** `/manifest.webmanifest` **200** / **510 B**
  («CaraCore CSO — Jornada», curto «CSO Jornada», `start_url` `/jornada/`, standalone,
  retrato); `/js/sw-jornada.js` **200** / **2.277 B** (cache `cso-jornada-estatico-v6`,
  **9** estáticos); `/js/cso-jornada-pwa.js` **200** / **12.472 B** (`jsQR`,
  `/jornada/checkin|checkout|confirmar|veiculo`, `odometroInicio`/`odometroFim`, delta em
  `kmRodados`). `/jornada/` sem sessão responde **200** / **4.331 B** com a tela de login
  e `noindex, follow`.
- **`docs/sitemap.xml`:** os **5** `<loc>` no domínio novo e os **5** `<lastmod>` subidos
  para **2026-12-23**.
- **Manual** (`docs/manual/*.md`) reescrito contra a 1.0.2: o caminho do pacote técnico
  `.zip` saiu (não existe mais nesta versão), a conferência passou a **duas** mídias e à
  seção **6**, e os detalhes operacionais medidos na 1.0.0 (caminhos de pasta,
  `primeiro-acesso.txt`, `recuperar-acesso.bat`, saúde em `:8080`) ficaram marcados como
  **não re-conferidos** em vez de reaproveitados como se fossem da 1.0.2.
- **Proteções:** nenhum binário, etiqueta, release, assinatura, workflow ou chave tocado;
  `E:\CC_KEYS` nunca acessado; `caracore-cso-quarkus` e a aplicação em
  `cso.caracore.com.br/jornada/` intocados; **nenhum push** nesta passada.

## Estado (2026-12-13) — arte de expedição do Transportes na vitrine

- A seção `#roadmap` de `docs/index.html` («Transportes, e o Virtual Tracker depois dele») ganhou a arte de expedição acima do cartão «O que fica claro hoje»: a coluna direita foi embrulhada em `<div class="space-y-6">` e a `figure` usa só o estilo de cartão da casa (`bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden`), com **0** linha de CSS nova; HTML balanceado na conferência de tags (**0** fechamentos inesperados, pilha vazia).
- Commit **`15d343670960087cd77d3536d4525d96fc095e65`** (pai `a63c75d`, **2** caminhos, **+6/−1**: `docs/index.html` e `docs/assets/img/cso-transportes-produto-v2.png` novo), autor e committer de 2026-12-13 12:10:32 −0300; a arte é **idêntica byte a byte** à da Central de Downloads (`caracore-loja`): PNG **1024×768** RGB, moldura de **6 px** `#1D4ED8`, **986.882 B**, sha256 `4d7eb70d43ed93d69b2e1d0f5877b7798a25c3ce9b638c5456cc2add2c7ea405`.
- Cena de expedição (caixas etiquetadas, prancheta, balança, fita), **sem mapa, GPS, rota, pessoas ou texto** — a página continua dizendo que o Transportes não faz roteirização automática, não mostra mapa e não rastreia o veículo.
- Envio: `a63c75d..15d3436` em fast-forward, `ls-remote` == HEAD, `git status --porcelain` **0**, sem `--force`, **0** etiquetas (local e remoto) e **0** releases.
- Pages `built` no `15d3436`, **25.800 ms**, `created_at` 2026-12-13T15:11:09Z. Prova (cache-buster `?v=15d3436` contra o `max-age=600`): `index.html` **200** / **31.570 B** / sha256 `b8a252a85c6c073ba65ce06e00eecc6e8ef9b5fe1cf45e529dca8ee805af62c3` == blob; o PNG **200** / **986.882 B** == blob; no corpo servido, **1** referência e **1** alt «bancada de expedição».
- Conferência visual no navegador real (`?v=15d3436`, Chrome via Puppeteer): desktop 1366×900 e celular 390×844, imagem `complete` com 1024×768 naturais nos dois; prints em `%TEMP%\shots\` (temporários).
- Higiene do lote: CR **0** (`tr -cd '\r' | wc -c`), U+FFFD **0**, `git diff --check` exit **0**, mensagem de commit em ASCII puro.
- Proteções: só os **2** arquivos do lote; as oficinas (`caracore-cso-quarkus`, `caracore-cso-transportes`) intocadas; sem etiqueta e sem release.

## Estado (2026-12-06) — Vitrine Comercial Unificada da Família CSO (Opção A)

Decisão do responsável: esta loja apresenta **lado a lado** os dois produtos
comerciais da linha CSO (`cso` e `transporte`), cada um com o contrato do seu canal
de atualização e com o ritual de verificação de integridade (SHA-256 + Ed25519).
As oficinas continuam sem copy de loja.

- `README.md` é a vitrine oficial: links medidos em 2026-12-06, tabela dos assets da
  `v1.0.0` e os comandos de conferência.
- **Artefato publicado do Transporte = pacote do projeto (`.zip`, 1.134 arquivos,
  com `run-prod.bat`/`.sh`, `src/`, `frontend/`, `docs/`), não instalador
  `.exe`/`.msi` com runtime embutido.** A copy não pode chamar de instalador
  enquanto esse formato não estiver na release.
- Assinatura conferida nesta data: `openssl dgst -verify` com a pública oficial
  `MCowBQYDK2VwAyEAjgvlnSgN5DNaL35vY9D+oAOTHoTRUfvS+JmZq7ZHdKE=` sobre
  `SHA256SUMS.txt` → `Verified OK`. A pública é divulgável; a privada nunca entra
  neste repositório nem nas oficinas.
- Pendente (não executado nesta passada): as páginas `docs/*.html` ainda carregam a
  copy de 17/10/2026 ("não há download público", "instalador indisponível — alvo
  08/11/2028"). Realinhar a Pages publicada é passada própria, autorizada à parte.

## Estado (17/10/2026) — histórico

- Home = proposta comercial de **Transportes com Virtual Tracker em desenvolvimento**, não conversão dos planos Frotas.
- Hero destaca o lançamento-alvo conjunto e CTAs de proposta/contato, sem comprar ou baixar produto ainda não publicado.
- Frotas disponível aparece como complemento, com link para seus preços na aplicação; não apresentar seus planos como preço de Transportes/VT.
- Stack detalhado em `tecnologia.html`. Confirmar publicação e homologação antes de anunciar disponibilidade, mesmo após a data-alvo.
- Sem depoimento inventado, sem % de economia, sem botão de `.exe` ativo.
- Aplicação Frotas (landing SEO, JSON-LD, cache 5 min, LCP WebP) vive na oficina Quarkus — **não** duplicar HTML de produto aqui.

## Regras

1. Toda copy/HTML/CSS da vitrine CSO mora **aqui**. A oficina Transportes (`caracore-cso-transportes`) não leva URL, clone nem copy de loja.
2. Hierarquia de CTA da vitrine (23/12/2026, vigente): o visitante **não** vai direto para a tela de senha. Primário = `#jornada` («Ver passo a passo e baixar (1.0.2)»); secundário = `https://cso.caracore.com.br/jornada/` («Já tenho conta da empresa — abrir /jornada/»), com o cartão QR `.cso-qr-card` (**88×88**) ao lado; apoio = `https://cso.caracore.com.br/` (CSO Frotas, de 3 a 50 veículos conforme o plano, contratado à parte ou junto). CTAs de uso da conta → `https://cso.caracore.com.br/` e `https://cso.caracore.com.br/login` (cadastro / login / checkout). Sem `/delivery/`. Download publicado só onde há release: hoje existe o Transportes em `caracore-transporte-releases`, **somente Windows** a partir da 1.0.2; o canal `cso` não tem artefato. *(Substitui a linha «CTA principal = `/jornada/` («Abrir no celular»)» desta regra e a equivalente do bloco de Estado de 23/12, que ficam como registro datado.)*
3. Promessa comercial amarrada ao artefato baixável: dizer o que a mídia publicada **é** e o que ainda **não** é. A regra antiga («o `.zip` publicado é pacote do projeto, não instalador») **venceu em 23/12/2026** — a 1.0.2 publica `.exe` e `.msi` com runtime `jlink` embutido e **não** publica `.zip`. Não reaproveitar a copy do `.zip` sem reler a release.
4. Wiki de alinhamento: `D:\onedrive\dev\caracore-wiki` (`wiki.caracore.com.br/projeto-cso.html`).
5. Publicação: GitHub Pages a partir de `docs/`.
6. Norte do ecossistema: `caracore-site/AGENTS.md` + `caracore-site/docs/ECOSYSTEM_MEMORIA.md` (o antigo `D:\onedrive\dev\AGENTS.md` não existe mais).
7. Tom da vitrine (23/12/2026): venda limpa — o diferencial é dito **afirmativo** (controle de jornada e posse do veículo/carga pela **coparticipação do entregador** no celular, por QR, sem hardware GPS nem central de vigilância, serve veículo próprio), e o filtro de mercado aparece como critério objetivo de **encaixe** («para quem serve» / «para quem não serve»), sem tom agressivo. Frase que nega valor ao produto próprio sai da superfície ativa («Nenhum plano inclui …», «Contratar Frotas não inclui …»); limite técnico continua dito, mas depois do benefício.
8. Funil «explicar antes de pedir acesso» (23/12/2026): dentro de `#jornada` mora a trilha **Passo 1 a Passo 4** (`id="passos"`) — instalar a retaguarda 1.0.2 (Windows; Linux fica na 1.0.1), abrir e armar a conta da empresa, cadastrar entregadores e veículos com a etiqueta QR gerada no painel, bipar o QR e rodar a jornada no navegador. O `/jornada/` nunca é vendido como cadastro avulso: sem conta da empresa em plano Corporativo e perfil ENTREGADOR vinculado ao motorista, não há turno para abrir. A **bipagem / check-in de posse do veículo** é parte ativa do produto entregue (verbo «bipar», não «lê o código»), e o limite medido do Passo 4 — a baixa de cada entrega bipada ainda não liberada, sem data confirmada — fica no cartão de honestidade colado à trilha. O JSON-LD espelha os quatro passos num nó `HowTo`.
9. Identidade **Amarelinha** (23/12/2026, vigente): a frente comercial chama *Amarelinha* ao fluxo de check-in/posse do Courier — tabuleiro `1 → [2, 3] → 4 → [5, 6] → 7 → [8, 9] → Céu`, em que **cada célula é um registro confirmado** e o **traço entre células é o trecho sem sinal**: pulo sem rastreio contínuo, nada medido e nada em fila; a confirmação acontece na parada seguinte com sinal. O selo mora em `docs/assets/brand/amarelinha-selo.svg` (**1.821 B**, 9 `<rect>` + arco do Céu + 6 traços `stroke-dasharray`), é ilustração do fluxo publicado e **não** promessa: o caderno de design da oficina (atos, sensores, rajada de sincronização, Caminhão Fantasma) não entra na copy. Vocabulário canônico somente em leitura: `D:\onedrive\dev\caracore-cso-transportes\docs\protocolo-amarelinha\`.
10. Rótulos aposentados e os fatos do laudo (23/12/2026): **`Virtual Tracker` e `Virtual Check` saem das quatro páginas publicadas** (0 ocorrências) e o **prazo `08/11/2028` não volta** como botão, meta ou aviso — saiu também o terceiro botão do `#roadmap` e a cláusula dos rodapés. A `master` mantém `id="virtual-tracker"` em `tecnologia.html` porque `caracore-wiki/docs/projeto-cso.html` aponta para essa âncora; o conteúdo da seção é a Amarelinha. Mais quatro travas de exatidão: **«em tempo real» só aparece no critério negativo** de «para quem serve/não serve» (a superfície afirmativa nomeia o gateway `api.caracore.com.br` e a confirmação por registro, nunca um fio contínuo); a legenda do Courier **não lista «entregas»** entre o que o celular faz hoje; o modo de uso é dito **«sem loja de apps»** (não «sem instalar app»); e o limite do plano Corporativo é **«até 50 veículos»**, sem piso de 3 — a faixa «3 a 50» pertence aos planos do Frotas e vem sempre com «conforme o plano». `channel` e `min_supported` são citados **como campos do envelope assinado**, não do JSON achatado do canal.
11. Padrão dos ativos do carrossel `#familia` (23/12/2026, recuperado por calibração e não por suposição): cada slide tem **exatamente 4** arquivos em `docs/assets/img/familia-cso/` — `familia-cso-0N-<slug>-{640,1024,1792}.webp` + `familia-cso-0N-<slug>-1024.jpg`. A receita que reproduz **16/16 byte a byte** os arquivos das slides 01–04 a partir dos mestres é: WebP `quality=80, method=6`; `-1792.webp` = mestre **sem resize** (1792×1024); `-1024.webp`/`-640.webp` = `resize((w, w*9//16), LANCZOS)` — a casa achata o 7:4 do mestre em **16:9** (1024×576 e 640×360), que é o `aspect-ratio: 16 / 9` do `.cso-slide-img`; JPEG = `resize((1024,576), LANCZOS)` + `quality=80, progressive=True`. O `<img>` leva sempre `width="1792" height="1024"` (dimensões do mestre), `loading="lazy"`, `decoding="async"` e `class="cso-slide-img"`. O carrossel tem hoje **5** slides (o quinto é a Amarelinha, `data-titulo="Amarelinha: etapas até o Céu"`); `carrossel-familia.js` gera indicadores, status e limites de `slides.length`, então **não** se mexe na lógica ao acrescentar slide — o que se atualiza à mão é o `aria-label` da involução («cinco ilustrações») e os contadores `N de 5`. O mestre mora em `C:\Users\chmul\Downloads\cc_facebook\carrossel-cso-familia-2026-12\` e é só lido, nunca reescrito.
