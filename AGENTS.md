# AGENTS.md — Loja CaraCore CSO

Clone local **canónico** (único): `D:\onedrive\dev\caracore-cso-releases`  
Remoto: https://github.com/chmulato/caracore-cso-releases  
Público: https://cso-transp.caracore.com.br/

Esta pasta é a **loja única** das duas frentes do CaraCore CSO:

| Frente | Oficina (não editar vitrine lá) | Status |
|--------|--------------------------------|--------|
| Gestão de Frotas (Web) | `D:\onedrive\dev\caracore-cso-quarkus` | Em produção em cso.caracore.com.br · canal `cso` = `404 no_release` (sem pacote desktop publicado) |
| Gestão de Transportes (Desktop) | `D:\onedrive\dev\caracore-cso-transportes` | Release **`v1.0.0` publicada** em `chmulato/caracore-transporte-releases` · canal `transporte` = `200 1.0.0` · Virtual Tracker / alvo comercial **08/11/2028** |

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
2. CTAs de uso → `https://cso.caracore.com.br/` (cadastro / login / checkout). Sem `/delivery/`. Download publicado só onde há release: hoje existe apenas o pacote do Transporte em `caracore-transporte-releases`; o canal `cso` não tem artefato.
3. Promessa comercial amarrada ao artefato baixável: dizer o que o `.zip` publicado **é** (pacote do projeto) e o que ainda **não** é (instalador `.exe`/`.msi`).
4. Wiki de alinhamento: `D:\onedrive\dev\caracore-wiki` (`wiki.caracore.com.br/projeto-cso.html`).
5. Publicação: GitHub Pages a partir de `docs/`.
6. Norte do ecossistema: `caracore-site/AGENTS.md` + `caracore-site/docs/ECOSYSTEM_MEMORIA.md` (o antigo `D:\onedrive\dev\AGENTS.md` não existe mais).
