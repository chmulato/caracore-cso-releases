# CaraCore CSO — Vitrine Comercial Unificada da Família CSO

**Decisão registrada 2026-12-06 (Opção A):** este repositório é a vitrine comercial
única dos **dois produtos comerciais da linha CSO** — **Gestão de Frotas** e
**Gestão de Transportes**. Toda copy de loja mora aqui; as oficinas que constroem
cada produto não publicam página de venda própria.

**Cara Core Informática** — Campo Largo, PR. Software local-first com
**verificação de integridade SHA-256** e **assinatura Ed25519**, publicadas junto
com cada release e em cada resposta do canal de atualização.

| Entrada | Endereço |
|---|---|
| Loja (GitHub Pages desta vitrine) | https://cso-transp.caracore.com.br/ |
| CSO Gestão de Frotas — aplicação | https://cso.caracore.com.br/ |
| CSO Gestão de Transportes — releases | https://github.com/chmulato/caracore-transporte-releases |
| Wiki do projeto | https://wiki.caracore.com.br/projeto-cso.html |
| Matriz institucional | https://www.caracore.com.br/ |
| Clone local (único) | `D:\onedrive\dev\caracore-cso-releases` |

## Os dois produtos, lado a lado

| | **CSO Gestão de Frotas** | **CSO Gestão de Transportes** |
|---|---|---|
| id no catálogo do gateway | `cso` | `transporte` |
| Para que serve | Controle de custos, abastecimento, manutenção e operação de frotas | Operação de entregas, gestão de couriers, clientes e preços |
| Como se usa | Aplicação **web**, multiempresa, com equipe e perfis | Aplicação para o computador, com base local |
| Onde está hoje | https://cso.caracore.com.br/ — **em produção** | Releases oficiais: https://github.com/chmulato/caracore-transporte-releases |
| Canal de atualização | https://api.caracore.com.br/releases/cso/latest | https://api.caracore.com.br/releases/transporte/latest |
| Estado medido do canal (2026-12-06) | **404 `no_release`** — nenhuma release desktop publicada | **200 OK — `1.0.0`** |
| Repositório de releases | https://github.com/chmulato/caracore-cso-releases (0 releases) | https://github.com/chmulato/caracore-transporte-releases (`v1.0.0`) |
| Oficina que constrói | `caracore-cso-quarkus` | `caracore-cso-transportes` |
| Licença | Proprietária institucional | Proprietária institucional |

Nenhuma das duas frentes é rastreador GPS, emissora de documento fiscal (NF-e,
NFC-e, CT-e) ou contabilidade. Os preços e planos vigentes da Frotas ficam na
própria aplicação (seção **Planos**), que é a fonte da verdade.

## CSO Gestão de Frotas (`cso`)

Uso no navegador, com conexão — não há fila offline nesta frente. O que a Frotas
entrega hoje:

- **Veículos e placa única:** cadastro com placa validada por país e sem duplicata
  dentro da empresa; status ATIVO / MANUTENÇÃO / INATIVO.
- **Abastecimentos:** registro por veículo, data e hodômetro, com consumo km/L.
- **Manutenções:** ordem de serviço com ciclo agendada → em aberto → concluída,
  sincronizada com o status do veículo.
- **Documentos:** vencimentos de documento do veículo e do condutor por país
  (RENAVAM / VIN / CPF / CNPJ no eixo `documentoPais`).
- **Equipe:** perfis ADMIN, GESTOR e ENTREGADOR, convite interno e chave de
  recuperação.
- **Relatórios e trilha de auditoria:** consumo, manutenção e CPK por veículo, com
  histórico de abastecimentos e ordens de serviço amarrados a veículo, data,
  hodômetro e empresa.

O plano do produto fica em `docs/plano-gestao-frota.md` na oficina
`caracore-cso-quarkus`. **O canal `cso` responde `404 no_release` porque ainda não
existe pacote desktop publicado desta frente** — quem contrata a Frotas hoje
compra gestão no navegador, não instalador e não GPS.

## CSO Gestão de Transportes (`transporte`)

Gestão de entregas e transporte de carga no computador, com o canal de
atualização **ativo**. Release oficial publicada:

| Asset | Tamanho | SHA-256 |
|---|---|---|
| [`cso-transporte-1.0.0.zip`](https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.0/cso-transporte-1.0.0.zip) | 33.300.657 B | `b6c701cffef61a18206502169afe5bf8a57242fc5327df5f2a4c697424e23783` |
| [`SHA256SUMS.txt`](https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.0/SHA256SUMS.txt) | 92 B | `e7ca358788968aea1bd6c053da70967b543114b8b620d84c0283c6bb8a4c025c` |
| [`SHA256SUMS.txt.sig`](https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.0/SHA256SUMS.txt.sig) | 64 B | `6732070f3f7eac420086fb9168291568a592ed4ab13ec6f5fe9e3c39ef84f728` |

Página da release: https://github.com/chmulato/caracore-transporte-releases/releases/tag/v1.0.0
(publicada em 2026-12-06T11:01:52Z, `draft: false`, `prerelease: false`).

**O que o pacote `.zip` contém** — medido no arquivo publicado: 1.134 arquivos
(42,8 MB descomprimidos) com o projeto completo: `src/`, `frontend/`,
`cs-desktop-fx/`, `scr/`, `docs/`, `distr/`, os lançadores `run-prod.bat`,
`run-prod.sh`, `cso.bat`, `run.bat`, `base-isolada.bat`, `recuperar-acesso.bat`/
`.sh` e `retencao.bat`. É, portanto, o **pacote do projeto para executar a partir
da fonte**; **não** é um instalador `.exe`/`.msi` com ambiente de execução
embutido — esse formato ainda não foi publicado nesta release. Medido no mesmo
arquivo: **0** `.jar`/`.class` compilados e **0** pasta `runtime/`, então para
executar a máquina precisa ter o **Java 25** instalado (o lançador `cso.bat`
avisa quando ele falta). Os dados da empresa ficam em
`%LOCALAPPDATA%\CaraCore\CSO\data` e os logs em `%LOCALAPPDATA%\CaraCore\CSO\log`.

## Como verificar a integridade do pacote (SHA-256 + Ed25519)

### 1. Conferir o SHA-256

**Windows (PowerShell):**

```powershell
Invoke-WebRequest `
  https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.0/cso-transporte-1.0.0.zip `
  -OutFile cso-transporte-1.0.0.zip
Get-FileHash .\cso-transporte-1.0.0.zip -Algorithm SHA256
```

O valor esperado é `b6c701cf…24e23783` (tabela acima). `Get-FileHash` devolve em
maiúsculas; a comparação é caso-a-caso.

**Git Bash / Linux / macOS:**

```bash
sha256sum cso-transporte-1.0.0.zip
# b6c701cffef61a18206502169afe5bf8a57242fc5327df5f2a4c697424e23783  cso-transporte-1.0.0.zip
```

Baixando também o `SHA256SUMS.txt` para a mesma pasta, a conferência em lote é:

```bash
tr -d '\r' < SHA256SUMS.txt | sha256sum -c -
# cso-transporte-1.0.0.zip: OK
```

O `tr -d '\r'` não é enfeite: o sidecar desta release foi gravado com fim de linha
CRLF e, sem ele, o `sha256sum` do Git Bash procura um arquivo chamado
`cso-transporte-1.0.0.zip` + `\r` e devolve `FAILED open or read`. A conferência da
assinatura abaixo não depende disso, porque recai sobre os bytes tal como publicados.

### 2. Conferir a assinatura Ed25519 do `SHA256SUMS.txt`

Requer OpenSSL 3 (o que vem com o Git for Windows atende).

```bash
printf -- '-----BEGIN PUBLIC KEY-----\nMCowBQYDK2VwAyEAjgvlnSgN5DNaL35vY9D+oAOTHoTRUfvS+JmZq7ZHdKE=\n-----END PUBLIC KEY-----\n' \
  > chave_publica.pem
openssl dgst -verify chave_publica.pem -signature SHA256SUMS.txt.sig SHA256SUMS.txt
# Verified OK
```

**Chave pública oficial** (SubjectPublicKeyInfo Ed25519, DER em Base64, 44 bytes,
fornecida pelo responsável da Cara Core em 05/12/2026 — preservar maiúsculas e
minúsculas exatamente):

```
MCowBQYDK2VwAyEAjgvlnSgN5DNaL35vY9D+oAOTHoTRUfvS+JmZq7ZHdKE=
```

A chave privada correspondente fica fora deste repositório e fora das oficinas, no
passo offline de assinatura das releases; nada de segredo é publicado aqui.

**O que essa conferência prova:** que o `SHA256SUMS.txt` que está na release foi
assinado por quem detém a chave oficial, e que o `.zip` que você baixou bate com o
hash ali listado. **O que ela não prova:** nada sobre o conteúdo funcional do
programa — para isso existem as evidências de homologação da oficina Transportes.

## O canal de atualização

O gateway `https://api.caracore.com.br` responde o manifesto da última versão
publicada. Para o Transporte, a resposta medida em 2026-12-06 foi:

```json
{"appId":"transporte","version":"1.0.0",
 "downloadUrl":"https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.0/cso-transporte-1.0.0.zip",
 "sha256":"b6c701cffef61a18206502169afe5bf8a57242fc5327df5f2a4c697424e23783",
 "releaseNotes":"Release inicial assinada (Ed25519) do CSO Gestao de Transportes.",
 "mandatory":false}
```

| Rota | Situação medida (2026-12-06, 11:20 UTC) |
|---|---|
| `GET /releases/transporte/latest` | **200** · 339 B · `1.0.0` |
| `GET /releases/transporte/latest.json` | **200** (mesma resposta) |
| `GET /releases/cso/latest` | **404** `{"error":"no_release"}` |
| `GET /releases/{pdv\|pdv-v4\|hub\|ink\|gaspar\|eco}/latest` | **200** (demais produtos da casa) |
| `GET /releases/naoexiste/latest` | **404** `{"error":"not_found"}` |
| `HEAD /releases/transporte/latest` | **405** — o canal aceita `GET`/`OPTIONS` |
| `GET /q/health` | **200** `UP` |

O gateway mantém cache de 15 minutos por app, que guarda também a ausência de
versão. `404 no_release` significa "produto conhecido sem release publicável";
`404 not_found` significa "id fora do catálogo". A verificação criptográfica do
manifesto é feita no cliente, que embute a chave pública.

## Virtual Tracker™

Capacidade de integração e localização entre as duas frentes, **planejada** com
lançamento-alvo conjunto em **08/11/2028**, sujeita a validação e homologação.
Não é terceiro produto e não está no contrato de hoje. A publicação da release
`1.0.0` do Transporte **não** antecipa essa decisão, e esta vitrine não afirma que
a `1.0.0` inclua GPS/mapa — isso não foi medido neste pacote.

## Páginas da vitrine

- [index.html](docs/index.html) — apresentação da família CSO
- [disponibilidade.html](docs/disponibilidade.html) — o que dá para usar e baixar hoje
  (`docs/download.html` mantém o link antigo e aponta para cá)
- [tecnologia.html](docs/tecnologia.html) — stacks das duas oficinas
- [canal-feedback.html](docs/canal-feedback.html) — e-mail, WhatsApp, Telegram
- `docs/manual/` — manual em Docsify · `docs/wiki/` — redireciona para o portal wiki

## Publicação

GitHub Pages a partir de `docs/` · domínio próprio `cso-transp.caracore.com.br`
(arquivo `docs/CNAME`). DNS no Registro.br: CNAME → `chmulato.github.io`.
O hostname legado `*.up.railway.app` **não** é URL pública da Frotas.

Codificação da vitrine: UTF-8 sem BOM, fim de linha LF (`* text=auto eol=lf`),
verificada no workflow `.github/workflows/readme-encoding-check.yml`.

## Canais de suporte

1. E-mail: suporte@caracore.com.br
2. WhatsApp: +55 41 9 9909-7797
3. Telegram: @chmulato

## Licenciamento

Licenciamento proprietário institucional da Cara Core Informática. Consulte
[LICENSE](LICENSE). A vitrine é publicada seguindo o ritual registrado em
[PUBLICACAO_CHECKLIST.md](PUBLICACAO_CHECKLIST.md): commit na `master`, etiqueta da
loja, push e release no GitHub com as notas do ciclo.

## Histórico

- [CHANGELOG.md](CHANGELOG.md) — decisões e mudanças da vitrine, por data
- [RELEASE_NOTES_2026-04-01.md](RELEASE_NOTES_2026-04-01.md) ·
  [RELEASE_NOTES_2026-05-21.md](RELEASE_NOTES_2026-05-21.md) — notas de ciclos anteriores
- [PLAINTEXT.TXT](PLAINTEXT.TXT) · [FEEDBACK.TXT](FEEDBACK.TXT) — registros históricos
  da construção da vitrine, preservados como estão
