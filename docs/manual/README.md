# Manual do CaraCore CSO

## Objetivo do Manual

Este manual apresenta o uso funcional da família CSO com foco em operação, instalação e
proteção de dados.

## Os dois produtos

São duas aplicações distintas, cada uma contratada à parte:

1. **CSO Gestão de Frotas** — aplicação **web** (`https://cso.caracore.com.br/`) para
   controle de veículos, abastecimento, manutenção, documentos e equipe. Não se instala
   nada: usa-se no navegador, com conexão.
2. **CSO Gestão de Transportes** — aplicação para o **computador** da empresa, com base
   local, para operação de entregas, couriers, clientes e preços. A versão atual é a
   **1.0.0**, publicada em 06/12/2026 com instaladores para Windows (`.exe` e `.msi`) e
   Linux (`.deb` e `.rpm`)
   ([release oficial](https://github.com/chmulato/caracore-transporte-releases/releases/tag/v1.0.0)).

## O que este manual cobre

1. Visão geral da solução.
2. Instalação e configuração inicial dos dois produtos.
3. Diretrizes de proteção de dados.
4. Resiliência offline dos dois produtos.

## Base técnica medida em 06/12/2026

| Produto | Oficina | Stack |
|---|---|---|
| Gestão de Frotas | `caracore-cso-quarkus` | Java 21 · Quarkus 3.8.2 · **PostgreSQL** na nuvem da Cara Core |
| Gestão de Transportes | `caracore-cso-transportes` | Java **25** · Quarkus 3.32.3 · SPA Vue 3 em janela desktop via Edge (--app) · **SQLite local** |

O SQLite é o banco da instalação do Transportes na máquina da empresa; o PostgreSQL é o
banco da Frotas, no servidor da Cara Core. Não há banco de teste em texto de produto.

## Referências do Manual

1. [Instalação e Configuração](instalacao.md).
2. [Proteção de Dados](protecao-dados.md).
3. [Resiliência Offline](resiliencia-offline.md).

## Segurança do pacote

O pacote publicado vem com `SHA256SUMS.txt` e a assinatura Ed25519 desse arquivo. A
conferência está na seção 5 de [Instalação e Configuração](instalacao.md).
