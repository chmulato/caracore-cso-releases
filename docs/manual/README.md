# Manual do CaraCore CSO

## Objetivo do Manual

Este manual apresenta o uso funcional da família CSO com foco em operação, instalação e
proteção de dados.

## As três frentes

São três frentes da mesma casa, cada uma contratada à parte:

1. **CSO Courier** — PWA no **celular** do motorista
   (`https://cso.caracore.com.br/jornada/`) para início e fim de jornada por QR. Não há
   arquivo para baixar: instala-se pelo navegador e só funciona com internet.
2. **CSO Gestão de Frotas** — aplicação **web** (`https://cso.caracore.com.br/`) para
   controle de veículos, abastecimento, manutenção, documentos e equipe. Não se instala
   nada: usa-se no navegador, com conexão.
3. **CSO Gestão de Transportes** — aplicação para o **computador** da empresa, com base
   local, para a retaguarda da operação de entregas. A versão atual é a **1.0.2**,
   publicada em 23/12/2026 com instaladores para **Windows** (`.exe` e `.msi`)
   ([release oficial](https://github.com/chmulato/caracore-transporte-releases/releases/tag/v1.0.2)).
   Não há mídia Linux, `.zip` nem macOS nesta versão.

O CSO Courier e a Gestão de Frotas são a **mesma aplicação web**: mesmo login, mesma
conta de empresa, mesmo banco. O Courier só entra para quem está em plano Corporativo com
perfil ENTREGADOR.

## O que este manual cobre

1. Visão geral da solução.
2. Instalação e configuração inicial das três frentes.
3. Diretrizes de proteção de dados.
4. Resiliência offline das três frentes.

## Base técnica medida em 06/12/2026

| Produto | Oficina | Stack |
|---|---|---|
| Gestão de Frotas | `caracore-cso-quarkus` | Java 21 · Quarkus 3.8.2 · **PostgreSQL** na nuvem da Cara Core |
| Gestão de Transportes | `caracore-cso-transportes` | Java **25** · Quarkus 3.32.3 · SPA Vue 3 em janela desktop via Edge (--app) · **SQLite local** |

O SQLite é o banco da instalação do Transportes na máquina da empresa; o PostgreSQL é o
banco da Frotas, no servidor da Cara Core. Não há banco de teste em texto de produto.

O CSO Courier não tem stack própria: é a casca PWA da aplicação Frotas, com um Service
Worker (`sw-jornada.js`, cache `cso-jornada-estatico-v6`) que guarda só arquivos estáticos.

## Referências do Manual

1. [Instalação e Configuração](instalacao.md).
2. [Proteção de Dados](protecao-dados.md).
3. [Resiliência Offline](resiliencia-offline.md).

## Segurança do pacote

A release 1.0.2 vem com `SHA256SUMS.txt` (duas linhas, uma por mídia) e com dois
envelopes assinados Ed25519, `transporte-manifest.json` e
`transporte-manifest-mandatory.json`. **Ela não vem com a assinatura do somatório**
(`SHA256SUMS.txt.sig` não foi gerada para este corte), e não há comando de verificação
publicado para os envelopes. A conferência arquivo por arquivo está na seção 6 de
[Instalação e Configuração](instalacao.md).
