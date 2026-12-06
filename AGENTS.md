# AGENTS.md — Loja CaraCore CSO

Clone local **canónico** (único): `D:\onedrive\dev\caracore-cso-releases`  
Remoto: https://github.com/chmulato/caracore-cso-releases  
Público: https://cso-transp.caracore.com.br/

Esta pasta é a **loja única** das duas frentes do CaraCore CSO:

| Frente | Oficina (não editar vitrine lá) | Status |
|--------|--------------------------------|--------|
| Gestão de Frotas (Web) | `D:\onedrive\dev\caracore-cso-quarkus` | Em produção em cso.caracore.com.br · canal `cso` = `404 no_release` (sem pacote desktop publicado) |
| Gestão de Transportes (Desktop) | `D:\onedrive\dev\caracore-cso-transportes` | Release **`v1.0.0` publicada** em `chmulato/caracore-transporte-releases` · canal `transporte` = `200 1.0.0` · Virtual Tracker / alvo comercial **08/11/2028** |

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
