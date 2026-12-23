# CaraCore CSO — Vitrine Comercial Unificada da Família CSO

**Decisão registrada 2026-12-06 (Opção A), ampliada em 2026-12-23:** este repositório é a
vitrine comercial única da linha CSO — **CSO Courier** (celular), **Gestão de Frotas** e
**Gestão de Transportes**. Toda copy de loja mora aqui; as oficinas que constroem cada
produto não publicam página de venda própria.

**Cara Core Informática** — Campo Largo, PR. Software local-first com
**verificação de integridade SHA-256** e **assinatura Ed25519**, publicadas junto
com cada release e em cada resposta do canal de atualização.

| Entrada | Endereço |
|---|---|
| Loja (GitHub Pages desta vitrine) | https://courier.caracore.com.br/ |
| CSO Courier — PWA do motorista | https://cso.caracore.com.br/jornada/ |
| CSO Gestão de Frotas — aplicação | https://cso.caracore.com.br/ |
| CSO Gestão de Transportes — releases | https://github.com/chmulato/caracore-transporte-releases |
| Wiki do projeto | https://wiki.caracore.com.br/projeto-cso.html |
| Matriz institucional | https://www.caracore.com.br/ |
| Clone local (único) | `D:\onedrive\dev\caracore-cso-releases` |

## As três frentes, lado a lado

| | **CSO Courier** | **CSO Gestão de Frotas** | **CSO Gestão de Transportes** |
|---|---|---|---|
| id no catálogo do gateway | — (segue a Frotas) | `cso` | `transporte` |
| Para que serve | Início e fim de jornada do motorista por QR | Controle de custos, abastecimento, manutenção e operação de frotas | Retaguarda da operação de entregas, couriers, clientes e preços |
| Como se usa | **PWA** no celular, instalado pelo navegador | Aplicação **web**, multiempresa, com equipe e perfis | Aplicação para o computador, com base local |
| Onde está hoje | https://cso.caracore.com.br/jornada/ — **no ar** | https://cso.caracore.com.br/ — **em produção** | Releases oficiais: https://github.com/chmulato/caracore-transporte-releases |
| Canal de atualização | não tem canal próprio | https://api.caracore.com.br/releases/cso/latest | https://api.caracore.com.br/releases/transporte/latest |
| Estado medido do canal (2026-12-23) | — | **404 `no_release`** — nenhuma release desktop publicada | **200 OK — `1.0.2`** |
| Repositório de releases | — | https://github.com/chmulato/caracore-cso-releases (0 releases) | https://github.com/chmulato/caracore-transporte-releases (`v1.0.2`) |
| Oficina que constrói | `caracore-cso-quarkus` | `caracore-cso-quarkus` | `caracore-cso-transportes` |
| Licença | Proprietária institucional | Proprietária institucional | Proprietária institucional |

O CSO Courier **não é um produto contratado à parte**: ele segue a elegibilidade da
empresa — plano **Corporativo** com perfil **ENTREGADOR** e termo de ciência aceito. É a
mesma aplicação web da Frotas, com uma casca PWA que só funciona com internet.

Nenhuma das três frentes é rastreador GPS, emissora de documento fiscal (NF-e, NFC-e,
NFS-e, CT-e) ou contabilidade. Os preços e planos vigentes da Frotas ficam na própria
aplicação (seção **Planos**), que é a fonte da verdade.

## CSO Courier (celular)

Não há arquivo para baixar: é um PWA instalado pelo navegador em
https://cso.caracore.com.br/jornada/. Medido no ar em 2026-12-23:

- `/manifest.webmanifest` — **200** / **510 B**: nome «CaraCore CSO — Jornada», curto
  «CSO Jornada», `start_url` e `scope` em `/jornada/`, `display standalone`, orientação
  retrato.
- `/js/sw-jornada.js` — **200** / **2.277 B**: cache `cso-jornada-estatico-v6` com
  **9** arquivos estáticos. O comentário de cabeça diz «SOMENTE recursos estáticos»,
  *online-only*.
- `/js/cso-jornada-pwa.js` — **200** / **12.472 B**: leitura de QR por `jsQR`, chamadas
  `/jornada/checkin`, `/jornada/checkout`, `/jornada/confirmar` e `/jornada/veiculo` com
  token, odômetro de início e fim (`odometroInicio` / `odometroFim`) e delta em `kmRodados`.
- `/jornada/` sem sessão — **200** / **4.331 B**, servindo a tela de login da aplicação com
  `noindex, follow`.

**O que isso não é:** não é GPS, não é antifurto, não guarda dado de negócio no aparelho
e **não tem fila offline** — sem internet, nada é concluído. A baixa de entregas por QR
ainda não está liberada.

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

Retaguarda da operação de entregas no computador da empresa, com o canal de
atualização **ativo**. Release oficial publicada em **23/12/2026**:

| Asset | Tamanho | SHA-256 |
|---|---|---|
| [`cso-transporte-1.0.2-windows-setup.exe`](https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.2/cso-transporte-1.0.2-windows-setup.exe) | 103.520.256 B | `4b404610ac26c7f93e10f357530c4c843708ccee7cfa23e5297629d39d6b5910` |
| [`cso-transporte-1.0.2-windows.msi`](https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.2/cso-transporte-1.0.2-windows.msi) | 102.925.674 B | `3b722e470e567201d453c0b059d6951c84d0b4017d3a5db2750d6e476f81fda0` |
| [`SHA256SUMS.txt`](https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.2/SHA256SUMS.txt) | 204 B | `ae01fd24ddde2071e58b951bf69851853c66cda87945f7006cbd3b4dc3681528` |
| [`transporte-manifest.json`](https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.2/transporte-manifest.json) | 1.353 B | `201dc17e86fa4a1cf515aa1ebefa5fae3acb27c1f6737e51c86589069e2ed2c6` |
| [`transporte-manifest-mandatory.json`](https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.2/transporte-manifest-mandatory.json) | 1.352 B | `31ee1332856a40c91942ec26350e46068ac9cbe7463cfcd80f8d14d2a299ce3c` |

Página da release: https://github.com/chmulato/caracore-transporte-releases/releases/tag/v1.0.2
(publicada em 2026-12-23T12:41:30Z, `draft: false`, `prerelease: false`, **5** assets).

**O que esta release é — medido nos próprios arquivos:** duas mídias de **Windows** com o
ambiente de execução embutido (runtime `jlink` **25.0.3**, 15 módulos fechados,
**57.208.258 B**), um `SHA256SUMS.txt` de **duas linhas** (uma por mídia) e dois
envelopes **Ed25519** assinados pela chave `cso-transporte-release-2026-a`. O corte é o
commit `f37c61d90cb43ce241ee58407c7130dd4091f999` da `master` de `chmulato/caracore-cso`;
o portão do corte rodou `mvn clean verify` com **1.025 testes em 126 classes**, sem falhas
nem ignorados. Os dados do operador ficam na máquina da empresa: a pasta é indicada por
`CSO_DATA_DIR` no primeiro arranque, porque não vem embutida no instalador.

**O que esta release não é:** **não existe** `.zip`, `.deb`, `.rpm` nem artefato para
macOS no corte. Quem opera Linux continua na **1.0.1**, a última com mídia Linux, e não
recebe aviso desta versão. A 1.0.2 **não traz** `SHA256SUMS.txt.sig` — a assinatura do
somatório não foi gerada para este corte.

> **A copy do `.zip` venceu.** Até a 1.0.1 este README descrevia o pacote `.zip` de
> bastidor (33.300.657 B, `b6c701cf…23783`) como o artefato publicado, com
> `run-prod.bat`/`cso.bat` e a exigência de Java 25 e Maven instalados. A 1.0.2 não
> publica esse pacote e o caminho não está mais disponível. O registro datado fica no
> [CHANGELOG.md](CHANGELOG.md); a regra viva no [AGENTS.md](AGENTS.md) foi reescrita.

## Como verificar a integridade do pacote (SHA-256)

### 1. Conferir o SHA-256

**Windows (PowerShell):**

```powershell
Invoke-WebRequest `
  https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.2/cso-transporte-1.0.2-windows-setup.exe `
  -OutFile cso-transporte-1.0.2-windows-setup.exe
Get-FileHash .\cso-transporte-1.0.2-windows-setup.exe -Algorithm SHA256
```

O valor esperado é `4b404610…d6b5910` (tabela acima). `Get-FileHash` devolve em
maiúsculas; a comparação é caso-a-caso.

**Git Bash:**

```bash
sha256sum cso-transporte-1.0.2-windows-setup.exe
# 4b404610ac26c7f93e10f357530c4c843708ccee7cfa23e5297629d39d6b5910  cso-transporte-1.0.2-windows-setup.exe
```

Baixando também o `SHA256SUMS.txt` para a mesma pasta, a conferência em lote é:

```bash
tr -d '\r' < SHA256SUMS.txt | sha256sum -c -
# cso-transporte-1.0.2-windows.msi: OK
# cso-transporte-1.0.2-windows-setup.exe: OK
```

O `tr -d '\r'` não é enfeite: o sidecar já veio com fim de linha CRLF em releases
anteriores e, sem ele, o `sha256sum` do Git Bash procura um arquivo terminado em `\r` e
devolve `FAILED open or read`.

A lista da 1.0.2 cobre **as duas mídias** e **não confere a si mesma nem aos envelopes**.

### 2. Sobre a assinatura Ed25519

A 1.0.2 **não traz** `SHA256SUMS.txt.sig`, então não há comando de verificação executável
para o cliente nesta versão: a assinatura do somatório não foi gerada. O que está assinado
são os dois envelopes `transporte-manifest.json` e `transporte-manifest-mandatory.json`
(Ed25519, `key_id` `cso-transporte-release-2026-a`), gerados pelo script de publicação e
conferidos com `-Verificar` **antes** de a release subir.

A chave pública oficial segue divulgável e preservada aqui para as conferências das
versões que traziam `.sig` (SubjectPublicKeyInfo Ed25519, DER em Base64, 44 bytes,
fornecida pelo responsável da Cara Core em 05/12/2026 — preservar maiúsculas e minúsculas
exatamente):

```
MCowBQYDK2VwAyEAjgvlnSgN5DNaL35vY9D+oAOTHoTRUfvS+JmZq7ZHdKE=
```

A chave privada correspondente fica fora deste repositório e fora das oficinas, no
passo offline de assinatura das releases; nada de segredo é publicado aqui.

**O que a conferência de SHA-256 prova:** que o arquivo que você baixou é byte a byte o
que está na release. **O que ela não prova:** a origem da release (para isso não há
comando publicado nesta versão) nem o conteúdo funcional do programa — para isso existem
as evidências de homologação da oficina Transportes.

## O canal de atualização

O gateway `https://api.caracore.com.br` responde o manifesto da última versão
publicada. Para o Transporte, a resposta medida em **2026-12-23** foi
(**3.003 B**; o campo `releaseNotes` traz o corpo inteiro da release e foi omitido aqui):

```json
{"appId":"transporte","version":"1.0.2",
 "downloadUrl":"https://github.com/chmulato/caracore-transporte-releases/releases/download/v1.0.2/cso-transporte-1.0.2-windows-setup.exe",
 "sha256":"4b404610ac26c7f93e10f357530c4c843708ccee7cfa23e5297629d39d6b5910",
 "mandatory":false}
```

| Rota | Situação medida (2026-12-23) |
|---|---|
| `GET /releases/transporte/latest` | **200** · 3.003 B · `1.0.2` |
| `GET /releases/transporte/latest.json` | **200** (mesma resposta) |
| `GET /releases/cso/latest` | **404** `{"error":"no_release"}` |
| `GET /releases/pdv/latest` | **200** · `3.2.12-free` |
| `GET /releases/hub/latest` | **200** · `2.1.0-rc1.10` |
| `GET /releases/ink/latest` | **200** · `2.2.1` |
| `GET /releases/gaspar/latest` | **200** · `1.7.4` |
| `GET /releases/eco/latest` | **200** · `1.0.7` |
| `GET /releases/naoexiste/latest` | **404** `{"error":"not_found"}` |
| `HEAD /releases/transporte/latest` | **405** — o canal aceita `GET`/`OPTIONS` |
| `GET /q/health` | **200** · 398 B · `status UP` (backend, prontidão e banco) |

O gateway mantém cache de 15 minutos por app, que guarda também a ausência de
versão. `404 no_release` significa "produto conhecido sem release publicável";
`404 not_found` significa "id fora do catálogo".

**Quem escolhe a mídia:** o canal achatado do gateway serve o `.exe`, porque escolhe o
primeiro asset em ordem alfabética que case com `zip|exe|msi`. Os dois envelopes assinados
nomeiam o `.msi`. Os dois arquivos são da mesma release e ambos conferem com o
`SHA256SUMS.txt`.

## Virtual Tracker™

Capacidade de integração e localização entre as frentes, **planejada** com
lançamento-alvo conjunto em **08/11/2028**, sujeita a validação e homologação.
Não é terceiro produto e não está no contrato de hoje. A publicação da release
`1.0.2` do Transporte **não** antecipa essa decisão, e esta vitrine não afirma que
a `1.0.2` inclua GPS/mapa — isso não foi medido neste pacote. O CSO Courier também
**não** é rastreador: ele registra início e fim de jornada por QR, com internet.

## Páginas da vitrine

- [index.html](docs/index.html) — apresentação das três frentes CSO
- [disponibilidade.html](docs/disponibilidade.html) — o que dá para usar e baixar hoje
  (`docs/download.html` mantém o link antigo e aponta para cá)
- [tecnologia.html](docs/tecnologia.html) — stacks das oficinas e a casca PWA do Courier
- [canal-feedback.html](docs/canal-feedback.html) — e-mail, WhatsApp, Telegram
- `docs/manual/` — manual em Docsify · `docs/wiki/` — redireciona para o portal wiki

## Publicação

GitHub Pages a partir de `docs/` · domínio próprio `courier.caracore.com.br`
(arquivo `docs/CNAME`). DNS no Registro.br: CNAME → `chmulato.github.io`.
O hostname legado `*.up.railway.app` **não** é URL pública da Frotas.

> **Estado do domínio medido em 23/12/2026 (depois das 14:41Z):** o domínio
> **já está no ar**. `https://courier.caracore.com.br/` responde **200**, o DNS resolve para
> os IPs do GitHub Pages, e a API do Pages informa `cname: courier.caracore.com.br`,
> `https_enforced: true` e `status: built` no commit `e8bc779`. O hostname antigo
> `cso-transp.caracore.com.br` **deixou de existir no DNS** (`NXDOMAIN`) — não serve mais
> nada. **O que ainda não subiu é o conteúdo:** a página publicada é a anterior a este lote e
> segue apontando o hostname morto em **8** ocorrências no `index.html`, **7** em cada uma das
> três irmãs, **5** `<loc>` no `sitemap.xml` e **1** linha de `Sitemap:` no `robots.txt`.
> Publicar este lote é o que fecha essa brecha.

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
