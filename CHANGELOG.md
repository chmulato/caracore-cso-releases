# Changelog - CaraCore CSO Loja

Este arquivo registra alterações relevantes da loja e da documentação de publicação.

## 2026-12-23 - Quinto slide da Amarelinha no carrossel `#familia`

### O que mudou

1. **O carrossel passa de 4 para 5 ilustrações**: entrou o slide da **Amarelinha** logo depois do
   slide «Família CSO», com `data-titulo="Amarelinha: etapas até o Céu"`,
   `aria-label="5 de 5 — Amarelinha"`, `<picture>` no mesmo contrato das irmãs (três candidatos
   `640w/1024w/1792w` + o mesmo `sizes`), `alt` de **397** caracteres descrevendo o tabuleiro com o
   CÉU em arco, a célula 3 destacada e o salto pontilhado da 3 para a 4, e legenda de **243**
   caracteres no vocabulário canônico: cada célula é um registro confirmado, o traço entre células é
   o trecho sem sinal — nada medido, nada em fila, confirmação na parada seguinte. A involução passou
   a dizer «cinco ilustrações» e os quatro contadores antigos subiram de `N de 4` para `N de 5`.
2. **O padrão de derivação foi recuperado por calibração, não por suposição**: reencodando os
   quatro mestres do lote (`C:\Users\chmul\Downloads\cc_facebook\carrossel-cso-familia-2026-12\`)
   contra os **16** arquivos já commitados das slides 01–04, a receita bate **16/16 byte a byte** —
   WebP `quality=80, method=6`; o `-1792.webp` é o mestre **sem redimensionar** (1792×1024); o
   `-1024.webp` e o `-640.webp` são `resize((w, w*9//16), LANCZOS)` — ou seja, a casa **achata 7:4 em
   16:9** (1.024×576 e 640×360), que é exatamente o `aspect-ratio: 16 / 9` do `.cso-slide-img`; o
   JPEG de reserva é `resize((1024,576), LANCZOS)` + `quality=80, progressive=True`. As quatro
   variantes novas: `-1792.webp` **51.516 B**, `-1024.webp` **26.264 B**, `-640.webp` **15.078 B**,
   `-1024.jpg` **47.653 B** — **140.511 B** somados. Ficam menores que as das slides 01–04 (36,8 a
   189,6 KB por largura) porque a arte é vetorial chapada, **não** porque o parâmetro mudou.
3. **O arquivo mestre não foi tocado**: `cso_carrossel_05_amarelinha.png` **879.797 B**,
   **1792×1024**, sha256 `74d8735f780db94b0bcdabdc4892c1a5215e7ce80ee925301bd6dd08d7db12ab`
   conferido **antes e depois** da geração, com o mesmo `mtime`. A cópia espelho da matriz
   (`caracore-site/vibe_images/cso_carrossel_05_amarelinha_1798065507668_0b7587fa.png`) também tem os
   mesmos **879.797 B**.
4. **Nenhuma linha de lógica do carrossel mudou**: `docs/assets/js/carrossel-familia.js` gera
   indicadores, status e limites a partir de `slides.length` (linhas **20–24** e **43**), então o
   quinto slide aparece sozinho; o único toque no arquivo foi o comentário de cabeçalho, que dizia
   «os quatro slides ficam empilhados» e passou a «os cinco» (**1/1**).
5. **Altura do bloco azul e do carrossel preservadas por medida, não por promessa** (Chromium,
   arquivo local, A/B contra a base `10dee72`): altura do `.cso-carrossel` **411 / 410 / 527 / 631 px**
   em 320 / 390 / 768 / 1280 — **idêntica** à da base nos quatro pontos, inclusive com o slide 5
   ativo; altura de `#familia` **2.571 / 2.181 / 1.749 / 1.765 px**, também **idêntica**; o topo de
   `#passos` seguiu em 5.754 (320) e 4.948 (390). Indicadores **4 → 5**, quatro cliques em
   «Próxima ilustração» pousam no slide 5, o `currentSrc` escolhido é o `-640.webp` a 320/390 e o
   `-1024.webp` a 768/1280 com `complete=true`, `Home`/`End`/seta/`anterior` continuam funcionando e
   os slides não ativos permanecem `display:none`. Cartão do QR **88×88** apontando para
   `https://cso.caracore.com.br/jornada/`, cor da legenda `rgb(75,85,99)`/14 px e overflow horizontal
   **0** nas quatro larguras.
6. **Rótulos e prazos continuam fora**: `Virtual Tracker`, `Virtual Check`, `08/11/2028`,
   «alvo conjunto», «instalar app» e `cso-transp.caracore` seguem com **0** ocorrências nas quatro
   páginas, inclusive dentro do bloco novo. A linha «Quatro frentes que conversam entre si» do
   parágrafo do herói **não** foi mexida de propósito: a quinta ilustração é o **caminho** que liga
   as frentes, não uma frente nova — e o texto pesa na altura do bloco azul.
7. **Portões**: bateria nova do lote **99 verdes × 0 vermelhos**; controle negativo na base
   `10dee72` **66 × 20**, com os **20** vermelhos sendo exatamente os dentes do slide 5 (contagem,
   `data-titulo`, os cinco `aria-label`, os quatro arquivos e o comentário do script); bateria da
   Amarelinha do lote anterior **55 × 0** (sem regressão); grade de 20 células **17 × 3**, com os
   **3** vermelhos **os mesmos da base** (tabela dentro de contêiner com rolagem horizontal em
   `index` 320/390 e `tecnologia` 320). Higiene: CR **0**, BOM **0**, U+FFFD **0**, tags balanceadas
   (pilha vazia), JSON-LD parseável, `git diff --check` **rc 0**. Escopo provado por sha256 contra a
   base: **9** caminhos byte a byte idênticos (`tecnologia/disponibilidade/canal-feedback`,
   `sitemap.xml`, `robots.txt`, `CNAME`, o SVG do QR, `cso-theme.css`, `tailwind.css`); só
   `docs/index.html` (**+13/−5**, 66.039 B, 708 linhas) e o comentário do script mudaram, mais os
   **4** ativos novos. `sitemap.xml` segue com **5** `<loc>` e **5** `<lastmod>2026-12-23` — ativos de
   imagem não entram no índice. **0** etiqueta, **0** release, **0** binário de produto, **0**
   workflow disparado, nenhuma chave lida, `E:\CC_KEYS` intocado, canal `transporte` não consultado
   nesta passada, `caracore-cso-quarkus` intocado.

## 2026-12-23 - Amarelinha no lugar dos rótulos legados e o laudo corrigido

### O que mudou

1. **Amarelinha vira a identidade do fluxo publicado**: dentro de `#jornada`, colado ao cartão de
   honestidade, entrou o bloco **«Amarelinha: o caminho é feito de pousos, não de um fio contínuo»**
   — selo + **3** parágrafos dizendo que cada célula é um **registro confirmado** (QR bipado, posse
   aceita, check-in com hodômetro, check-out) e que o **traço pontilhado é o trecho sem sinal**:
   nada medido, nada em fila, confirmação na parada seguinte. O subtítulo de `#passos` passou a
   nomear a trilha e o nó `HowTo` do JSON-LD ganhou a mesma cláusula.
2. **Selo novo, barato e sem rede**: `docs/assets/brand/amarelinha-selo.svg` (**1.821 B**,
   **9** `<rect>` numerados de 1 a 9 nos pares `[2,3]`, `[5,6]`, `[8,9]`, arco do **Céu** e **6**
   traços `stroke-dasharray` entre células). Só o namespace `www.w3.org` dentro do arquivo, **0**
   recurso externo, `role="img"` com `<title>`/`<desc>`, referenciado **1** vez com `alt` de
   **252 B** e `loading="lazy"`. O destino do QR não se mexeu.
3. **Rótulos e prazo saem da frente comercial**: `Virtual Tracker` caiu de **15** para **0**
   ocorrências e `08/11/2028` de **14** para **0** nas **4** páginas, somados «alvo conjunto» (**3 →
   0**) e `Virtual Check` (já **0**). Saiu o **terceiro botão** do `#roadmap` («Virtual Tracker
   integrado (alvo 08/11/2028)»), a cláusula de prazo saiu dos **4 rodapés** idênticos, e a seção
   `#virtual-tracker` de `tecnologia.html` foi **reescrita como Amarelinha** — mantém o `id` legado
   porque a wiki aponta para ele, ganha `id="amarelinha"` no `<h2>`, troca a etiqueta «Em
   desenvolvimento» por «Fluxo publicado · localização contínua fora da venda» e desnomeia o texto
   do botão de WhatsApp. **A data não foi reativada em lugar nenhum.**
4. **As cinco correções do laudo, todas medidas antes de escrever**: (a) «em tempo real» caiu de
   **3** para **1** no `index` e só sobrevive no critério negativo de «para quem não serve» — as
   frases afirmativas agora nomeiam o gateway `api.caracore.com.br` e a confirmação por registro;
   (b) a legenda do carrossel do Courier saiu de «check-in, **entregas** e hodômetro» para
   «check-in de posse do veículo, turno aberto e fechado e hodômetro», com a baixa de entregas
   dita não liberada; (c) «Sem instalar app» virou **«Sem loja de apps»** nas **2** linhas;
   (d) «Frota de 3 a 50 veículos no plano Corporativo» virou **«até 50 veículos»**, e a faixa
   «3 a 50» ficou só onde vem «conforme o plano» (meta + **3** frases do Frotas);
   (e) `disponibilidade.html` deixou de afirmar que o JSON do canal traz `channel` e
   `min_supported`.
5. **O canal e o envelope, relidos em 23/12/2026**: `releases/transporte/latest.json` responde
   **200 / 3.003 B** com **6** chaves — `appId`, `downloadUrl`, `mandatory false`, `releaseNotes`,
   `sha256`, `version 1.0.2` — e o `downloadUrl` termina em `.exe`. **Não há** `channel` nem
   `min_supported` nesse arquivo. Os **dois** envelopes assinados trazem `min_supported 1.0.1` no
   topo e, dentro do `payload` (base64 decodificado na bancada), **`channel stable`** com
   `min_supported 1.0.1`; os `assets` nomeiam o `.msi`. A linha da página foi reescrita com essa
   separação e com a leitura datada.
6. **A ordem do funil e a hierarquia de CTA ficaram intactas**: primário «Ver passo a passo e
   baixar (1.0.2)» ancorado em `#jornada`, secundário «Já tenho conta da empresa — abrir /jornada/»
   com o cartão QR de **88×88**, apoio ao CSO Frotas; `1.0.2` somente Windows e `1.0.1` como última
   mídia Linux seguem ditos. `sitemap.xml` (**5** `<loc>`, **5** `<lastmod>` em 2026-12-23),
   `robots.txt`, `CNAME` e os demais assets intocados.

### Números e portões

- **Base**: `25664aa` (o `HEAD` da perna anterior, já publicado). **Diff** contra a base,
  somando os **7** caminhos (**4** páginas, **1** asset novo, `AGENTS.md` **+2/−0** com as regras
  **9** e **10**, e este bloco): **+159/−31**, medido com `git diff --numstat 25664aa HEAD`.
- **Por arquivo** (linhas | bytes): `docs/index.html` **+21/−10** (689 → **700** linhas,
  62.411 → **64.470 B**), `docs/tecnologia.html` **+11/−12** (240 → **239**, 25.047 → **25.158 B**),
  `docs/disponibilidade.html` **+6/−6** (331, 31.525 → **32.204 B**), `docs/canal-feedback.html`
  **+2/−2** (196, 15.775 → **15.874 B**), `amarelinha-selo.svg` **0/31** (**1.821 B** novo).
- **Fatos preservados** (HEAD | agora, somando as 4 páginas): `1.0.2` **25 | 25**, `1.0.1` **5 | 5**,
  hodômetro **8 | 9**, CSV **4 | 4**, `Corporativo` **10 | 10**, `ENTREGADOR` **6 | 6**,
  `CSO Jornada` **1 | 1**, «12 h» **2 | 2**, «apenas arquivos estáticos» **1 | 1**, «não salva
  dado» **1 | 1**, `cso-qr-card` **2 | 2**, `id="jornada"` **1 | 1**, `familia` **41 | 41**,
  coparticipação **3 | 3**, `R$ 79,90/mês` **3 | 3**, `cso-transp.caracore` **0 | 0**.
- **Estaticamente**: **55 verdes x 0 vermelhos** na bateria do lote (rótulos aposentados,
  identidade por página, as cinco correções, selo, funil e destino do QR, JSON-LD parseável nas
  **4** páginas, stack de tags **0|0**, CR **0** / BOM **0** / U+FFFD **0** nos **5** arquivos).
  Controle negativo: a mesma bateria contra `25664aa` dá **17 vermelhos** e **para por ENOENT** na
  seção do selo — o asset não existe na base, prova de que ele é novo.
- **Chromium** (bancada, `file://`, 4 páginas x 5 larguras = **20** células): placar idêntico nas
  duas pernas — **17 verdes x 3 vermelhos**, `overflowX = 0` em todas, **0** imagem quebrada,
  **1** `<h1>`, QR **88×88**, `#passos` presente. Os **3** vermelhos são contagem de ofensores e
  batem com a base: **13** em `index` a 320/390 e **15** em `tecnologia` a 320, **todos dentro de
  container com rolagem horizontal** (`13/13` e `15/15`, `semRolha = 0`), herança das tabelas
  `table.w-full` em `overflow-x-auto`, não deste lote.
- **Selo renderizado**: natural **120x250** e caixa **120x250** nas quatro larguras (320/390/768/
  1280), célula da grade **288 px** a 320, coluna de texto **238 → 475 px**, `overflow = 0`.
- **A dobra não estourou** (medido contra a base em 390x844 e 1280x800): o CTA primário continua em
  **702 px** e **489 px** — **delta 0** nas duas pernas; `#passos` desceu **+145 px** a 390 e
  **+56 px** a 1280 (legendas do carrossel mais longas), o topo do selo cai em **7.139 px** a 390 e
  **4.326 px** a 1280, e o documento cresceu **+849 px** / **+426 px**.
- **Fora do lote, nomeado**: `docs/manual/*.md` e o `README.md` da raiz seguem citando a trilha
  interna com data — documentação de bastidor, não superfície comercial destas **4** páginas; a
  wiki (`caracore-wiki/docs/projeto-cso.html`) ainda usa o rótulo antigo e aponta para
  `#virtual-tracker`, que por isso foi preservado.
- **Proteções**: **0** `git add -A`, **0** `--force`, **0** etiqueta, **0** release, **0** binário,
  **0** workflow disparado, **0** chave lida, `E:\CC_KEYS` nunca acessado, canal `transporte` só
  lido por HTTP, `caracore-cso-quarkus` intocado.



### O que mudou

1. **A trilha entra antes da parede de senha**: a seção `#jornada` trocou os três passos antigos
   por **«Como funciona na prática» — Passo 1 a Passo 4**, com `id="passos"` no cabeçalho interno e
   **4** cartões `article.cso-step.step-box`. Passo 1 baixa e instala a retaguarda **1.0.2**
   (somente Windows; **Linux fica na 1.0.1**), com ponteiro para `disponibilidade.html` e para o
   `manual/`. Passo 2 abre e arma a conta da empresa no CSO Frotas (cadastro sem cartão, plano
   **Corporativo** libera o celular) e a base operacional. Passo 3 cadastra veículos com a
   **etiqueta QR gerada no painel**, o login do entregador com perfil **ENTREGADOR** vinculado ao
   motorista, e os clientes e entregas da rota. Passo 4 é a **bipagem**: entra com a conta da
   empresa, aceita o termo, bipa o QR do veículo, confirma a posse, check-in com hodômetro,
   check-out fecha o turno e o delta em km sai no histórico e no CSV.
2. **Nova hierarquia de CTA**: primário **«Ver passo a passo e baixar (1.0.2)», ancorado em
   `#jornada`** (herói e cabeçalho); secundário **«Já tenho conta da empresa — abrir /jornada/»** com
   o cartão `.cso-qr-card` de **88×88** ao lado; apoio para **CSO Frotas** em
   `https://cso.caracore.com.br/` («de 3 a 50 veículos conforme o plano, contratado à parte ou
   junto»). O cabeçalho passou de **1** botão de acesso para **3** (Entrar, Ver passo a passo,
   Baixar 1.0.2), e o bloco final `#demo` reescreveu a mesma ordem.
3. **Bipagem como produto, não como detalhe**: o verbo «lê o QR» virou **«bipa o QR»** no herói,
   no `meta description`, no `og:description`, no `twitter:description` e no JSON-LD, e o primeiro
   cartão de `#courier` foi retitulado **«Bipagem do veículo: check-in e check-out»** nomeando a
   etiqueta do veículo. O ícone morto `fa-qrcode` (fora do subset vendorizado) saiu do cartão e
   entrou um **SVG inline** de **5** formas, o que baixou de **4** para **3** os ícones fora do
   subset nesta página.
4. **`HowTo` no JSON-LD**: o `@graph` passou de **5** para **6** nós — `HowTo` com **4**
   `HowToStep` espelhando a trilha, cada um com a URL do degrau real (`disponibilidade.html`,
   `cso.caracore.com.br/`, `#passos`, `cso.caracore.com.br/jornada/`). `totalTime` foi **cortado do
   rascunho** por não haver medição de tempo de implantação.
5. **Correção de fato contra o brief**: o Passo 4 pedia «registra as entregas na tela do
   entregador». Lido no `/js/cso-jornada-pwa.js` publicado (**12.472 B**), o componente expõe
   **4** endpoints (`/jornada/veiculo`, `/jornada/confirmar`, `/jornada/checkin`,
   `/jornada/checkout`) e o vocabulário `odometroInicio`/`odometroFim`/`kmRodados` — **não** há
   baixa de entrega. A trilha então diz posse, turno, hodômetro e CSV, e o **cartão de honestidade**
   colado à trilha afirma que a baixa de cada entrega bipada **ainda não está liberada e não tem
   data confirmada**.
6. **O que ficou igual**: `0` ocorrências de «não inclui» e de `cso-transp.caracore` nas quatro
   páginas, o carrossel `#familia` do bloco azul (**41** ocorrências de `familia`, igual ao `HEAD`),
   **1** `<h1>`, `sitemap.xml` com **5** `<loc>` e **5** `<lastmod>` em 2026-12-23 (já correntes),
   `robots.txt`, `CNAME` e os assets intocados. Suporte técnico segue **opcional**, **R$ 79,90/mês**,
   por escrito e em horário comercial, sem 24 h nem desenvolvimento sob encomenda.

### Números e portões

- **Base**: o pedido nomina `f49217e`; o `HEAD` real era **`9e4d129`** (três commits adiante, já
  publicados), e o lote foi construído sobre ele.
- **Diff**: **3** caminhos — `docs/index.html` **+97/−33** (**624 → 688** linhas, **55.585 →
  62.411 B**), `AGENTS.md` **+2/−1** (regra **2** reescrita e regra **8** nova) e este bloco do
  `CHANGELOG.md`.
- **Fatos preservados** (HEAD | agora): `1.0.2` **18 | 25**, `1.0.1` **3 | 5**, hodômetro **6 | 8**,
  CSV **2 | 4**, `Corporativo` **9 | 10**, `ENTREGADOR` **5 | 6**, «de 3 a 50 veículos» **4 | 5**,
  `CSO Jornada` **1 | 1**, «12 h» **2 | 2**, «não salva dado» **1 | 1**, `08/11/2028` **2 | 2**,
  `cso-qr-card` **2 | 2**, `id="jornada"` **1 | 1**.
- **Estaticamente**: **35 verdes x 0 vermelhos** — stack de tags balanceado nas **4** páginas,
  JSON-LD parseável, CR **0** / BOM **0** / U+FFFD **0**, **0** classe inerte nova
  (`mt-3` foi medido ausente no `tailwind.css` vendorizado e trocado por `mt-4`), **0** ícone novo
  fora do subset.
- **No Chromium** (headless local, 4 páginas x 320/390/768/1024/1280 = **20** células):
  **overflow-x 0** em todas, **0** imagem quebrada, **1** `<h1>`, QR do herói **88×88**, `#passos`
  presente só no lado novo, cabeçalho sem estouro a **1024**. Os **13** (`index`) e **15**
  (`tecnologia`) ofensores de 320/390 px estão **todos dentro de contêiner com rolagem horizontal**
  (as tabelas de mídia), **0** fora da rolha — e o **A/B contra o `HEAD` é idêntico**:
  **17 verdes x 3 vermelhas** dos dois lados, nas mesmas células.
- **Proteções**: **0** `git add -A`, **0** `--force`, **0** etiquetas, **0** releases, **0** binário
  tocado, **0** workflow disparado, nenhuma chave lida, `E:\` nunca acessado; nenhum registro datado
  anterior reescrito — aqui só entram a linha nova do changelog e a regra nova do `AGENTS.md`.


## 2026-12-23 - Copy de venda afirmativa e os três CTAs na vitrine do Courier

### O que mudou

1. **Tom afirmativo na entrada**: `meta description`, `og:description`, `twitter:description`
   e o `description` do JSON-LD passaram a dizer o diferencial em vez da negação — controle de
   jornada e confirmação de posse do veículo e da carga pela **coparticipação de quem dirige**,
   por QR no navegador, sem hardware instalado. O eyebrow do herói saiu de «PWA instalável» para
   «CSO Courier · controle de jornada no celular de quem dirige», e o parágrafo que chamava o
   produto de «aplicativo que o motorista instala» saiu da dobra.
2. **Os três CTAs do pedido**: principal `Abrir jornada no celular` (3 ocorrências — cabeçalho,
   herói e bloco final) para `https://cso.caracore.com.br/jornada/`, com o cartão
   `.cso-qr-card` (88 px) subido para dentro do herói e a microcopy «Sem instalar app ·
   operação online-only»; secundário `Baixar retaguarda Windows (1.0.2)` (3 ocorrências, com
   «Linux continua na 1.0.1» ao lado); apoio `Suporte técnico direto (R$ 79,90/mês)` (1),
   apontando para `canal-feedback.html`. Nenhum link de `1.0.0`/`1.0.1` como versão atual:
   **18** ocorrências de `1.0.2` e **0** de `1.0.0`.
3. **Filtro de mercado como encaixe, não como auto-negação**: o cartão «O que o CSO Courier não
   faz» virou o par «Para quem serve» (4 itens) × «Para quem não serve» (3 itens, aberto por
   «Falamos antes do cadastro, para ninguém perder tempo») mais o cartão «O que mais está medido
   hoje», que recebeu os fatos que estavam no cartão antigo — cache só de estáticos, jornada
   auto-encerrada em 12 h com trilha de auditoria, e o parágrafo «Quando liberado» da baixa de
   entregas e do gateway. **0** perdas de fato na conferência contra o `HEAD` (hodômetro,
   ENTREGADOR, Corporativo, 3 a 50, CSV, 12 h, `api.caracore.com.br`, 08/11/2028, 1.0.1/1.0.2).
4. **Copy defensiva removida por medida** (novo | HEAD): «Nenhum plano inclui Transportes nem
   Virtual Tracker» **0 | 1**, «Não atendemos ligações» **0 | 1**, «Instale o aplicativo» **0 | 1**,
   «não é o preço do» **0 | 1**, «aplicativo que o motorista instala» **0 | 1**. As irmãs
   `disponibilidade.html` e `tecnologia.html` perderam cada uma a frase «Contratar a Frotas não
   inclui o Transportes» — **0** ocorrências de «não inclui» nas quatro páginas. O passo 1 do
   `#jornada` passou a «Abra o link no celular», porque o navegador oferece instalar e o app se
   chama CSO Jornada: a promessa «sem instalar app» e o PWA instalável convivem.
5. **Classe inerte do lote, corrigida antes do push**: o grid novo pedia `mt-12`, ausente do
   `tailwind.css` vendorizado (medido no bundle, não por palpite); virou `mt-8`. As outras
   ausências achadas no censo (`space-y-6`, `overflow-hidden`, `font-mono`, `h-auto`, `mr-4`,
   `mt-10`, `sm:text-4xl` e os quatro ícones `fa-qrcode`/`fa-gauge`/`fa-file-signature`/
   `fa-van-shuttle`) são preexistência nomeada — **0** classes e **0** ícones inertes novos
   entraram neste lote.
6. **Portões**: `overflow-x` **0** e **0** ofensores fora de contêiner com rolagem nas 5 larguras
   320/390/768/1024/1280 do `index.html` editado, **0** imagem quebrada, **1** `<h1>`,
   **0** erro de console; A/B nas 16 células (4 páginas × 320/390/768/1280) do `HEAD` contra o
   editado deu **13 verdes × 3 vermelhos** nos dois lados, com as mesmas 3 células vermelhas
   (colunas de tabela dentro de `.overflow-x-auto`) — sem regressão. Pilha de tags fechada
   (**0** erros), CR **0**, BOM **0**, U+FFFD **0**, `git diff --check` **rc 0**.
7. **Intocados**: `docs/sitemap.xml` (já com os 5 `<loc>` em `2026-12-23`), `docs/robots.txt`,
   `docs/CNAME`, os quatro `.html` restantes, o `assets/`, os manuais, nenhum binário, etiqueta,
   release, workflow ou chave; `E:\CC_KEYS` nunca acessado; nenhum registro datado anterior
   reescrito — aqui só a linha nova entra.

## 2026-12-23 - Carrossel entra no bloco azul do herói: uma seção só na entrada

### O que mudou

1. **Uma seção, um bloco azul**: `#familia` deixou de ser seção própria e virou a metade de
   baixo do herói — o `id` passou para a seção `portal-hero` e a ordem medida no DOM é
   `familia` → `courier` → `jornada`. Carrossel, título «A família CSO inteira», nota de
   elegibilidade, ligacao de apoio e cartao do QR de 88 px moram no mesmo gradiente, sem barra
   lateral e sem duplicar seçao. O titulo e a sinopse passaram a branco/`blue-100` sobre o azul.
2. **CTAs sem duplicata**: dentro do azul ficaram uma jornada, uma «Baixar o desktop 1.0.2» e
   uma «Conhecer o CSO Gestão de Frotas» (saiu a fileira repetida da seçao antiga). Legenda do
   cartao do QR: «Aponte a câmera do celular, ou digite: cso.caracore.com.br/jornada/».
3. **Contraste medido, nao presumido**: o pe do bloco assenta em faixa translucida
   `.cso-familia-band` (`rgba(11,37,69,.45)`); razoes amostradas no ponto real de cada texto
   sobre as paradas do gradiente: **7,16 a 9,58:1** (piso AA 4,5). As utilidades novas
   (`md:flex-row`, `mt-10`, 88 px) nao existem no `tailwind.css` vendorado e viraram classes
   nomeadas em `cso-theme.css`.
4. **Dobra fechada no desktop**: com a fusao o topo do carrossel caiu de 805 px para **697 px**
   a 1280×720 — entra na primeira tela. A 390×844 o topo mede 1034 px: no celular a chamada do
   herói ainda ocupa a dobra, e enxugar esse texto segue decisao editorial do dono.
5. **Sem regressoes**: overflow horizontal 0 em 320/390/768/1280, alvos de toque 44×44,
   setas/dots/teclado/swipe e empilhamento sem JS funcionando, 0 erros de console, QR exatamente
   88×88 px. Os 16 arquivos de `docs/assets/img/familia-cso/` e o `courier-qr-jornada.svg` nao
   foram tocados. A entrada de cima («colada abaixo da chamada») fica como registro datado.

## 2026-12-23 - Carrossel promovido à dobra de entrada e QR gigante reduzido a cartão de 88 px

### O que mudou

1. **Herói passa a só a chamada principal**: saiu a figura de QR de 240 px que ocupava a
   coluna direita do `grid` (removido junto); a chamada — selo, H1, descrição, os dois CTAs e a
   negação de GPS/NF-e — foi centralizada em coluna única com espaçamento apertado via
   `.cso-hero-compact`. Nenhuma palavra do texto foi cortada.
2. **`#familia` colada abaixo da chamada**: ordem medida no DOM — cabeçalho → herói →
   `familia` → `courier`. Topo do carrossel medido em 805 px a 1280×720 e 791 px a 768×1024
   (44 % da peça visível nessa dobra); fechar 100 % na dobra de 720 px exigiria cortar texto
   do herói, o que é decisão editorial do dono, registrada aqui como aberto.
3. **QR único da página é o cartão de 88 px** no pé do carrossel (classe `.cso-qr-card`,
   medida fixa em CSS porque o `tailwind.css` vendorado não tem a utilitária), agora com a
   legenda que a figura grande tinha: «Leia o QR com a câmera do celular, ou digite:
   cso.caracore.com.br/jornada/». O ativo `courier-qr-jornada.svg` não foi tocado.
4. **Sem regressões medidas**: overflow horizontal 0 em 320/390/768/1280 (a tabela de
   planos excede a largura dentro do próprio invólucro `overflow-x-auto`, comportamento já
   existente de container, não da página), alvos de toque 44×44, setas/dots/teclado/swipe e o
   empilhamento sem JS funcionando, 0 erros de console. Os 16 arquivos de
   `docs/assets/img/familia-cso/` e as três CTAs seguem intactos.
5. **Correção de registro da entrada de cima**: o peso total dos 16 arquivos é
   1.527.213 B (medido em `ls`), não «1.491 KB».

## 2026-12-23 - Carrossel da família CSO na vitrine (`index.html#familia`)

### O que mudou

1. **Carrossel de 4 ilustrações** embutido entre o herói e `#courier`: Courier, Gestão de
   Transportes, Frotas e Família CSO (API Gateway). As artes vêm do lote
   `cc_facebook\carrossel-cso-familia-2026-12` (1792×1024, 16:9 exato) e entraram na vitrine
   **só como variantes leves**: WebP em 640/1024/1792 + JPEG 1024 de reserva
   (`docs/assets/img/familia-cso/`, 16 arquivos, 1.527.213 B no total; o maior peso servido a um
   slide é 190 KB). Os PNG-mestres não entraram no repositório.
2. **Navegação acessível**: botões anterior/próximo e indicadores gerados em
   `docs/assets/js/carrossel-familia.js` (setas do teclado com o carrossel focado, Home/End,
   arraste horizontal no toque, região `aria-live`, sem avanço automático). Sem JavaScript os
   quatro slides ficam empilhados e legíveis. Alvos de toque medidos em 44×44 px a 390 px.
3. **CTAs preservadas**: principal `https://cso.caracore.com.br/jornada/`, secundária
   desktop 1.0.2 (`disponibilidade.html`) e apoio `https://cso.caracore.com.br/`. O QR da
   jornada aparece pequeno (88 px, 80 px renderizados) ao lado das CTAs, fora do bloco do
   herói. Legendas alinhadas ao plano de frota («de 3 a 50 veículos conforme o plano»), sem
   promessa de GPS, NF-e ou Linux/ZIP na 1.0.2.
4. **Setas em SVG inline**: o `fontawesome` vendorizado é uma subconjunto de 14 ícones sem
   `fa-chevron-*` (e sem `fa-mobile-screen-button`, que já nascia invisivo no CTA do bloco
   novo) — as setas do carrossel não dependem dele. Ícones ausentes do subconjunto em
   outras seções da página são preexistência nomeada, não tocada neste lote.
5. **Portões**: overflow horizontal **0** em 320/390/768/1280 (Chromium headless), HTML
   balanceado, BOM **0**, CR **0**, U+FFFD **0**, `git diff --check` **rc 0**, 0 erros de
   console, `alt` descritivo em português nos 4 slides.

## 2026-12-23 - Domínio `courier.caracore.com.br` e a vitrine das três frentes

### O que mudou

1. **Domínio.** `docs/CNAME` passou de `cso-transp.caracore.com.br` para
   `courier.caracore.com.br` (23 B, sem quebra de linha final). A troca do domínio velho
   saiu em **15 arquivos / 57 ocorrências** rastreadas, com censo antes e depois: os nomes
   de asset (`cso-transporte-1.0.x-*`, `cso-transportes-produto-v2.png`) e o nome da
   oficina (`caracore-cso-transportes`) não são domínio e ficaram intactos. Em superfície
   ativa (`href`, `rel=canonical`, `og:url`, `<loc>`, `CNAME`, `robots.txt`) o domínio
   velho não restou.
2. **`docs/index.html` reescrito** (41.127 B) em torno do **CSO Courier** como destaque:
   hero com QR Code da jornada (`docs/assets/img/courier-qr-jornada.svg`, novo, 18.721 B,
   423 `<rect>`, decodifica para `https://cso.caracore.com.br/jornada/`), seções `#courier`
   (o que faz, o que não faz, quando liberado), `#jornada` (três passos), `#roadmap`
   (desktop 1.0.2) e `#frotas` (produto avulso, cartão secundário). JSON-LD com **5** nós
   em `@graph`, um único `<h1>`, **15** ocorrências de `1.0.2` e **0** de `1.0.0`. Os
   âncoras de entrada das páginas irmãs (`#dores`, `#jornada`, `#planos`, `#roadmap`)
   foram preservados.
3. **CTA principal** passou a ser `https://cso.caracore.com.br/jornada/` («Abrir no
   celular») nas quatro páginas; a secundária é a mídia Windows 1.0.2. O botão «Começar
   grátis» do menu virou «Abrir no celular» (o botão de corpo da `disponibilidade.html`
   foi conferido para não cair junto).
4. **Menu compartilhado** das três irmãs alinhado por regra de linha exata (5 regras, 1
   ocorrência cada), com o `aria-current` próprio de cada página intacto.
5. **`docs/tecnologia.html`** ganhou a seção `#courier` (manifesto, Service Worker,
   endpoints, odômetro e o que a tecnologia não faz) e a seção do Transportes foi reescrita
   para a 1.0.2; a tabela de stack deixou de se chamar «das duas aplicações».
6. **`docs/disponibilidade.html`**: nova seção do CSO Courier antes da da Frotas; tabela de
   hashes trocada pelas **5** assets medidas da 1.0.2 (saíram as linhas `.deb`, `.rpm`,
   `.zip` e `SHA256SUMS.txt.sig`); o bloco de verificação deixou de prometer um comando de
   assinatura que não existe nesta versão.
7. **`docs/sitemap.xml`**: os **5** `<lastmod>` subidos para 2026-12-23.
8. **Manual** (`docs/manual/*.md`) reescrito contra a 1.0.2: o caminho do pacote técnico
   `.zip` saiu (não existe mais nesta versão), a conferência passou a duas mídias e à
   seção 6, e os detalhes operacionais medidos na 1.0.0 (caminhos de pasta,
   `primeiro-acesso.txt`, `recuperar-acesso.bat`, saúde em `:8080`) foram marcados como
   **não re-conferidos** em vez de reaproveitados como se fossem da 1.0.2.
9. **`README.md`** reescrito para as três frentes, com a tabela de assets da 1.0.2, os
   fatos medidos do PWA no ar e a tabela de rotas do gateway reexecutada em 23/12/2026.
10. **`AGENTS.md`**: nova seção de estado datada, a tabela de frentes ganhou o Courier e as
    regras 2 e 3 foram reescritas — a regra do `.zip` («é pacote do projeto, não
    instalador») **venceu**, porque a 1.0.2 publica `.exe`/`.msi` com runtime embutido e não
    publica `.zip`.
11. **Overflow horizontal corrigido.** A seção `#courier` de `docs/tecnologia.html` estourava
    a largura da tela: um `<li class="flex">` dentro de `grid` herda `min-width: auto` e o
    token `<code>` sem espaço de quebra (`cso-jornada-estatico-v6`, `/jornada/confirmar`)
    forcejava o trilho a **667 px** numa tela de 390 px (**+326** de excesso). O remédio é
    **três** regras em `docs/assets/css/cso-theme.css` — `li.flex { min-width: 0 }`,
    `li.flex code { overflow-wrap: anywhere }` e `li.flex > span { min-width: 0 }` — mais o
    texto dos **8** `<li>` da seção embrulhado em `<span>`, porque o item flex anônimo não se
    endereça por CSS. **Cada regra sozinha não muda nada**; só o conjunto fecha.

### O que foi medido na fonte (não de memória)

- Release `v1.0.2` em `chmulato/caracore-transporte-releases`, publicada
  `2026-12-23T12:41:30Z`, `draft: false`, `prerelease: false`, **5** assets: `.exe`
  103.520.256 B, `.msi` 102.925.674 B, `SHA256SUMS.txt` 204 B (duas linhas),
  `transporte-manifest.json` 1.353 B e `transporte-manifest-mandatory.json` 1.352 B.
- Os dois envelopes são Ed25519, `key_id` `cso-transporte-release-2026-a`; o slot
  `windows-setup` nomeia o `.msi`, e o canal achatado serve o `.exe` por escolha do
  primeiro asset em ordem alfabética que case com `zip|exe|msi`.
- Java embutido: runtime `jlink` 25.0.3, 15 módulos fechados, 57.208.258 B. Portão do
  corte: 1.025 testes em 126 classes, sem falhas nem ignorados.
- Canal `transporte` em `api.caracore.com.br`: **200** / 3.003 B / `version 1.0.2` /
  `mandatory false`. Canal `cso`: **404** `no_release`.
- PWA no ar: `/manifest.webmanifest` 200 / 510 B; `/js/sw-jornada.js` 200 / 2.277 B
  (cache `cso-jornada-estatico-v6`, 9 estáticos); `/js/cso-jornada-pwa.js` 200 / 12.472 B.
- **Portão de viewport** (Chromium headless, bancada local em `docs/`, página rolarada até o
  fim antes de medir): as **4** páginas em **320 / 390 / 768 / 1280 px** fecham com
  **excesso horizontal 0** nas **16** células, **0** ofensores fora de contêiner com
  rolagem e **0** imagem quebrada. O par de referência é a `master` antes do lote
  (`git archive HEAD`): ela já estava limpa em 390/768/1280 e **estourava +28 em 320 px**
  só depois do remédio — medido, não presumido.
- **QR do herói**: o `courier-qr-jornada.svg` que sai nesta vitrine foi rasterizado 1:1 dos
  seus próprios `<rect>` (**422** módulos + 1 fundo, **423** no total, 360×360) e decodificado
  por `jsQR` em `https://cso.caracore.com.br/jornada/` — bateu.

### O que ficou sabido e não foi corrigido

- **Alvos de toque abaixo de 44 px em 390 px**: as quatro páginas traziam **24 / 21 / 19 / 18**
  antes do lote e passam a **24 / 23 / 20 / 20** — os novos são os links da lista «Os produtos»
  do rodapé, da mesma classe dos links de rodapé e menu que já vinham abaixo do piso. O rodapé
  copia o portal do PDV de propósito; mexer nele aqui desalinharia as lojas. Fica declarado.

### O que ainda não está feito

- **O domínio já virou; o conteúdo não.** Medido depois das 14:41Z de 23/12:
  `https://courier.caracore.com.br/` responde **200**, o DNS resolve e a API do Pages
  informa `cname: courier.caracore.com.br`, `https_enforced: true` e `status: built` no
  commit **`e8bc779`** («Update CNAME»). O hostname antigo `cso-transp.caracore.com.br`
  **deixou de existir no DNS** (`NXDOMAIN`). A frase «o domínio não responde / segue no ar
  com 200», escrita neste mesmo arquivo antes da medição, está **vencida** e foi corrigida.
- **A brecha que sobra:** o conteúdo publicado é o anterior a este lote — o `index.html`
  servido é **31.570 B** / `b8a252a85c6c…` == blob do `HEAD`, com **8** ocorrências do
  hostname morto e **0** do novo; `robots.txt` **1** velho, `sitemap.xml` **5** velhos e as
  três irmãs **7** velhas cada. Publicar este lote fecha a brecha.
- **A `master` local está 1 atrás.** O commit `e8bc779` já está no `origin/master` e troca o
  mesmo `docs/CNAME` deste lote (conteúdo idêntico), então o `docs/CNAME` do trabalho é
  duplicata do que já subiu — o commit futuro precisa nascer sobre `e8bc779`.
- **Nenhum push neste lote.** A entrega foi o diff, a lista de arquivos e a conferência de
  resíduo; publicação é passo separado e autorizado por pedido.
- **Os 24 espelhos** em outros repositórios (`caracore-site`, `caracore-loja`,
  `caracore-wiki`, `caracore-tools`, `caracore-retro`, `caracore-eco`, mais a menção vencida
  no `AGENTS.md` de `caracore-cso-quarkus`) ficam para o segundo lote, com a lista na mão e
  autorização arquivo a arquivo.

### Promessas que saíram por não terem evidência

- O comando `openssl dgst -verify` sobre `SHA256SUMS.txt.sig`: a 1.0.2 **não traz** o
  `.sig`, e não há comando de verificação publicado para os envelopes. A página passou a
  dizer isso em vez de ensinar um passo que não roda.
- «Quatro instaladores prontos» e «pacote ZIP de bastidor» como artefato atual: ambos
  venceram com a 1.0.2.
- Os caminhos de pasta de dados, `primeiro-acesso.txt`, `recuperar-acesso.bat` e a saúde em
  `:8080` foram medidos na 1.0.0 e **não** foram re-conferidos na 1.0.2; ficaram marcados
  como tal no manual, em vez de reaproveitados.

## 2026-12-06 - Páginas publicadas alinhadas ao pacote 1.0.0 (`docs/`)

### O que fechou

1. As páginas da vitrine deixaram de negar o download do Transportes. `docs/index.html`,
   `docs/disponibilidade.html`, `docs/tecnologia.html` e `docs/canal-feedback.html` passam
   a dizer o que está medido: a release `v1.0.0` de 06/12/2026 (`draft: false`,
   `prerelease: false`), o ZIP de 33.300.657 bytes com SHA-256
   `b6c701cffef61a18206502169afe5bf8a57242fc5327df5f2a4c697424e23783`, o `SHA256SUMS.txt`
   (92 B) e a assinatura `.sig` (64 B), e o canal `transporte` respondendo `200` com `1.0.0`.
2. Manual reescrito contra a medição: `docs/manual/instalacao.md` descreve o que se baixa
   (ZIP, não instalador), o que a máquina precisa ter (**Java 25**, porque o pacote publicado
   não traz `runtime/` nem artefato compilado), os lançadores (`cso.bat` para janela,
   `run-prod.bat`/`.sh` para navegador em `http://localhost:8080`), a pasta de dados
   (`%LOCALAPPDATA%\CaraCore\CSO\data`, arquivo `csonline.db`), a verificação de saúde
   (`/csonline/api/health`), o arquivo de senha inicial (`data\primeiro-acesso.txt`) e a
   contingência por `recuperar-acesso.bat`.
3. `docs/manual/README.md`, `protecao-dados.md` e `resiliencia-offline.md` separaram os dois
   produtos, que antes eram tratados como um só desktop: **Frotas** é web, com PostgreSQL na
   nuvem da Cara Core e sem fila offline; **Transportes** é local, com SQLite na máquina da
   empresa. As versões registradas são as medidas nas oficinas: Frotas Java 21 / Quarkus
   3.8.2 (`caracore-cso-quarkus`) e Transportes Java 25 / Quarkus 3.32.3 / JavaFX 21.0.1 no
   módulo de janela (`caracore-cso-transportes`).

### Promessas que saíram por não terem evidência

4. **Criptografia de dados em repouso**: retirada. Não existe implementação de cifra do
   banco nas fontes principais do Transportes, então o `csonline.db` é legível por quem tem
   acesso à pasta — o manual agora diz isso e manda restringir o computador da operação.
5. **Backup automático**: a frase "rotinas de backup local" saiu; não foi medido nenhum
   backup automático na 1.0.0. O `retencao.bat` é retenção (e roda em simulação por padrão),
   não cópia de segurança.
6. **"Validação CVE em 01/04/2026 sem ocorrências"**: removida do manual — não há medição
   anexada a essa data. No lugar ficou a conferência provável do pacote (SHA-256 + Ed25519).
7. **Roteirização automática, mapa e rastreamento**: continuam fora da copy. Não há classe
   `Rota` nem medição de otimização na oficina, e o Virtual Tracker segue em desenvolvimento
   com alvo conjunto **08/11/2028**.

### Rastreabilidade

8. `docs/sitemap.xml`: os **5** `<lastmod>` passam a **2026-12-06** — são as 5 URLs do mapa
   e todas foram tocadas neste lote (`/`, `disponibilidade.html`, `tecnologia.html`,
   `canal-feedback.html` e `manual/`, esta última pelos `.md` que o Docsify renderiza).
9. Fecha o item 12 do bloco anterior ("Fora desta passada").
10. Nada foi alterado nas oficinas `caracore-cso-quarkus` e `caracore-cso-transportes` — a
    leitura nelas foi somente para medir. Nenhuma etiqueta, release, deploy ou variável de
    ambiente foi criada ou tocada, e nenhum comando foi executado no Railway.

## 2026-12-06 - Vitrine Comercial Unificada da Família CSO (Opção A)

### Decisão

1. Registrada a **Opção A**: `caracore-cso-releases` é a vitrine comercial única dos **dois** produtos comerciais da linha CSO — Gestão de Frotas (`cso`) e Gestão de Transportes (`transporte`) — apresentados lado a lado, cada um com seu canal de atualização e seu repositório de releases. As oficinas não levam copy de loja.

### Vitrine (`README.md`)

2. `README.md` reestruturado: tabela comparativa das duas frentes, seção por produto, contrato do canal de atualização e o ritual de verificação de integridade com comandos pronta-cola (Windows PowerShell e Git Bash/Linux/macOS).
3. Publicados os links medidos nesta data (`200`/`404`/`405` de cada rota, `GET /q/health` = `UP`), a release `v1.0.0` do Transporte com os três assets e seus SHA-256, e a **chave pública Ed25519 oficial** usada na conferência.
4. Identidade preservada: Cara Core Informática (Campo Largo, PR), local-first com verificação SHA-256 / Ed25519, licença proprietária institucional, canais de suporte e o hostname legado `*.up.railway.app` fora das URLs públicas.

### Verificação de integridade (medida, não presumida)

5. SHA-256 do `.zip` conferido por **quatro vias independentes**: resposta do canal, `SHA256SUMS.txt` publicado, campo `digest` do próprio GitHub e `sha256sum` local do arquivo baixado — todas `b6c701cf…24e23783`.
6. Achado do ensaio: o `SHA256SUMS.txt` publicado termina em **CRLF**, então `sha256sum -c SHA256SUMS.txt` falha no Git Bash procurando `cso-transporte-1.0.0.zip\r`. A vitrine publica a forma que funciona — `tr -d '\r' < SHA256SUMS.txt | sha256sum -c -` → `OK` — e explica o porquê.
7. Assinatura conferida offline: `openssl dgst -verify` da pública oficial sobre `SHA256SUMS.txt` → **`Verified OK`**; a pública antiga inválida devolve `Verification failure`, o que descarta conferência vazia.
8. Varredura do artefato publicado: 1.134 arquivos / 42,8 MB, **0** chaves privadas PEM, credenciais de evidência redigidas (`login-admin.json` = `eyJ<redigido-A59>`) e os 2 JWT restantes são estruturas de teste (`alg HS256`, `sub ADMIN`, `exp 9999999999`).

### Correção de copy

9. O pacote `cso-transporte-1.0.0.zip` **não é instalador**: é o projeto completo com lançadores (`run-prod.bat`/`.sh`, `cso.bat`, `run.bat`, `base-isolada.bat`, `recuperar-acesso.*`, `retencao.bat`). A vitrine diz isso com as entradas medidas; `.exe`/`.msi` seguem sem publicação.
10. `AGENTS.md` ganha o estado datado de 2026-12-06 e a regra 3 (promessa amarrada ao artefato baixável); o estado de 17/10/2026 fica marcado como **histórico**, sem reescrita.
11. `PUBLICACAO_CHECKLIST.md` corrigido onde contradiz a casa: caminho do clone (`D:/onedrive/dev/…`) e branch (`main` → `master`), com aviso de que a etiqueta e a release dos passos 3/5/6 só se executam sob autorização.

### Fora desta passada

12. As páginas publicadas em `docs/` (`index.html`, `disponibilidade.html`, `tecnologia.html`) ainda trazem a copy de 17/10/2026 sobre indisponibilidade de download. Realinhamento da Pages é passada própria, autorizada à parte. — **Fechado no mesmo dia**, no bloco "Páginas publicadas alinhadas ao pacote 1.0.0 (`docs/`)" acima.
13. Nenhuma release, etiqueta ou variável de ambiente foi criada ou alterada aqui; nenhum comando de deploy foi executado.

## 2026-10-17 - Transportes com Virtual Tracker: alvo conjunto

### Relay sem dados de trajeto em Frotas

- Decisão confirmada: E2EE celular-desktop, com chave privada de descriptografia somente na instalação do cliente. Frotas conecta/encaminha, não lê ou armazena posições, rotas, informações de trânsito ou envelopes de telemetria.
- Home e tecnologia refletem a proposta de soberania. Critérios do plano incluem ausência de persistência em logs/APM/proxy/cache/filas e limites de memória/banda/conexões do relay. Capacidade ainda em planejamento, não implementada.

### Rastreabilidade do plano

- A oficina Transportes consolidou o backlog mestre integrado INT-01..21, em seis etapas E0–E5, com dependências, donos por oficina e aceites vinculados às promessas da home.
- As 10 sprints de evolução local não equivalem ao total do lançamento. Prova de viabilidade móvel e estimativa/capacidade antecedem o compromisso de execução; oferta/publicação dependem de homologação.
- Planejamento apenas: nenhuma tarefa de GPS/integração concluída e nenhuma nova promessa comercial adicionada.

### Clareza comercial e contato

- Benefício no título: organizar entregas e acompanhar deslocamentos pelo celular; explicação simples dos papéis de Frotas, Transportes e Virtual Tracker.
- CTA principal “Conversar sobre minha operação” abre WhatsApp com mensagem de interesse preenchida; CTA secundário explica o funcionamento. E-mail e Telegram permanecem como alternativas com links diretos na página de contato.
- Detalhes de arquitetura ficam na página de tecnologia. Data-alvo, estágio de desenvolvimento, limites de conexão/localização e ausência de contratação antecipada continuam explícitos.

1. Decisão explícita do responsável: lançamento-alvo conjunto de Gestão de Transportes e Virtual Tracker em **08/11/2028**, substituindo a previsão de VT após dezembro de 2028, sem janela confirmada. É mudança de planejamento, não entrega ou homologação.
2. Home reposicionada para o produto da oficina Transportes; Frotas Web aparece como aplicação complementar disponível. Removidos cards de preço Frotas para não sugerirem preço de Transportes/VT.
3. Virtual Tracker definido como capacidade de integração e localização, não terceiro produto. Interface/hop em Frotas e histórico/mapa em Transportes; localização online-only, sem fila no celular.
4. Download, tecnologia, feedback e rodapés alinhados ao mesmo alvo, com preço/pacotes indefinidos e sem oferta antecipada. Contador não anuncia disponibilidade automaticamente ao atingir a data.
5. Esta revisão não implementa GPS/integração nem publica instalador. Publicação da vitrine depende de commit/push e deploy separados.

## 2026-09-29 - Roadmap alinhado à fila empresarial

### Loja
1. As páginas de home, download, tecnologia e feedback informam a janela FRO de **08/abr–dez/2027** e o freeze do Momento 1 em **08/11/2026**.
2. A home esclarece que Frotas já está no ar, que o freeze não é um novo lançamento e que o escopo FRO ainda não está disponível. Momento 2/PWA fica para depois de dez/2028, sem janela confirmada.

## 2026-09-05 - Home de conversão (Frotas hoje)

### Loja
1. Home reescrita para vender o que existe agora: hero com um H1, dois CTAs e “já tem conta”.
2. Seções de valor, “para quem é” e planos em cards — stack e 2028 saíram do topo.
3. Sem depoimento inventado e sem percentual de economia. GPS e Transportes ficam no bloco “ainda não está no contrato”.
4. `AGENTS.md` e `.cursor/rules/project-memory.mdc` descrevem a home de conversão para outras IAs.

---

## 2026-09-05 - Loja única e CSO unificado em 2028

### Loja
1. Copy da home, download, tecnologia e feedback: esta Pages é a loja das **duas** frentes; em **08/11/2028** Frotas + Transportes passam a ser **um só CaraCore CSO**.
2. Rodapé único em todas as páginas: Frotas disponível · completar frota 1º trim. 2027 · CSO único 08/11/2028 · GPS fora do contrato de hoje.
3. Cards Equipe e Operação alinham o que a Frotas já entrega (troca de perfil pelo ADMIN; KM no abastecimento/viagem; veículo inativo).
4. Transportes continua em Garagem — sem instalador e sem novidade de download. Contratar a Frotas hoje não inclui o desktop.

---

## 2026-05-21 - Ciclo de qualidade e progresso da oficina

### Progresso da oficina
1. Suite de testes backend zerada: 331 / 331 testes, 0 falhas (era 190 / 200).
2. Plano de casos de uso concluído: UC-01 a UC-10 todos implementados.
3. ATO 1 do Protocolo Amarelinha (Geometria): sequência obrigatória de 5 checkpoints implementada e testada.
4. Testes frontend Vitest: 34 / 34 green.
5. Flyway expandido: V1-V13 (13 migrações ativas).

### Segurança
1. Validação CVE em 2026-05-21 sem ocorrências críticas.
2. Validação CVE em 2026-05-21 sem ocorrências de alta severidade.

### Documentação
1. CHANGELOG.md, README.md: atualizados.
2. Loja: evo-roadmap-footer atualizado com milestones de maio/2026.

---

## 2026-04-01 - Atualização de vitrine para publicação

### Inclusões
1. Banner de pré-lançamento com data oficial da versão 1.0.0 (08/11/2028) na página inicial.
2. Chamada para demonstração na matriz institucional.
3. Página de download com orientação de instalação e verificação de integridade SHA-256.
4. Canal de feedback com rotas para e-mail, WhatsApp e Telegram.
5. Publicação do manual em estrutura Docsify.

### Ajustes
1. Revisão da comunicação institucional sobre segurança de dados locais em SQLite.
2. Consolidação da relação entre loja e matriz para apresentação e consultoria.

### Segurança
1. Validação CVE em 2026-04-01 sem ocorrências críticas.
2. Validação CVE em 2026-04-01 sem ocorrências de alta severidade.
