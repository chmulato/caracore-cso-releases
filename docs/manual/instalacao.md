# Instalação e uso das frentes CSO

São três frentes, com dois caminhos de instalação:

- **CSO Courier** — PWA no celular do motorista, em `https://cso.caracore.com.br/jornada/`.
  Não há arquivo para baixar: instala-se pelo próprio navegador. Só funciona com internet.
- **CSO Gestão de Frotas** — aplicação **web** em `https://cso.caracore.com.br/`. Não se
  instala nada: usa-se no navegador, com conexão.
- **CSO Gestão de Transportes** — aplicação para o **computador** da empresa, que chega
  pelo **instalador** do Windows, com o ambiente Java já dentro.

## 1. CSO Courier — instala pelo navegador

1. Abra `https://cso.caracore.com.br/jornada/` no celular.
2. Instale pelo menu do navegador ("Instalar aplicativo" ou "Adicionar à tela inicial"). O
   aplicativo se apresenta como **CaraCore CSO — Jornada**, nome curto **CSO Jornada**.
3. Entre com a conta da empresa. Só entra quem está em plano **Corporativo** com perfil
   **ENTREGADOR** e aceita o termo de ciência.
4. Leia o QR do veículo para abrir a jornada (check-in) e fechá-la (check-out). O odômetro
   do veículo chega carregado no check-in; o fechamento mostra os km rodados da jornada.

**Só com internet.** O aparelho guarda apenas arquivos estáticos (cache
`cso-jornada-estatico-v6`, nove arquivos) e nenhum dado de negócio fica gravado no
celular — não há fila offline de jornada. Não é GPS e não é antifurto. A baixa de
entregas por QR ainda não está liberada.

## 2. Gestão de Frotas — não se instala

1. Acesse https://cso.caracore.com.br/ no navegador (computador ou celular).
2. Entre com a sua conta ou comece grátis no formulário de cadastro.
3. Não há instalador, pasta de programa ou arquivo local de banco para a Frotas: o
   dado fica no servidor da Cara Core e a operação precisa de conexão.

## 3. Gestão de Transportes — o que você baixa

A versão **1.0.2** foi publicada em 23/12/2026 em
https://github.com/chmulato/caracore-transporte-releases/releases/tag/v1.0.2 com
**duas mídias de Windows** e três arquivos de conferência:

| Arquivo | Bytes | O que é |
|---|---|---|
| `cso-transporte-1.0.2-windows-setup.exe` | 103.520.256 | instalador do Windows |
| `cso-transporte-1.0.2-windows.msi` | 102.925.674 | instalador alternativo do Windows, no formato MSI |
| `SHA256SUMS.txt` | 204 | lista com o resumo digital (SHA-256) das duas mídias, uma linha por mídia |
| `transporte-manifest.json` | 1.353 | envelope assinado Ed25519, `mandatory false` |
| `transporte-manifest-mandatory.json` | 1.352 | envelope assinado Ed25519, `mandatory true` |

**Nesta versão não existe `.zip`, `.deb`, `.rpm` nem artefato para macOS.** Quem opera
Linux continua na **1.0.1**, a última com mídia Linux, e não recebe aviso desta versão.

O Java vem embutido no pacote: runtime `jlink` **25.0.3**, 15 módulos fechados,
57.208.258 bytes. Não é preciso instalar Java nem Maven. Os dados do operador ficam na
máquina da empresa — a pasta é indicada por `CSO_DATA_DIR` no primeiro arranque, porque
não vem embutida no instalador.

O canal `transporte` em
https://api.caracore.com.br/releases/transporte/latest.json resolve a 1.0.2 com
`channel stable`, `mandatory false` e `min_supported 1.0.1`. Os dois envelopes assinados
nomeiam o `.msi`; o canal achatado do gateway serve o `.exe`, porque escolhe o primeiro
arquivo em ordem alfabética que case com `zip|exe|msi`. Os dois são desta release e
conferem com o `SHA256SUMS.txt`.

## 4. O que é preciso ter na máquina

**Pelo instalador:** nada além do próprio instalador — não se pede Maven nem Java
instalado. O `.exe` e o `.msi` ainda não têm assinatura Authenticode comercial, então o
Windows pode mostrar alerta de editor desconhecido na primeira execução: não desative o
SmartScreen nem o antivírus, confira o resumo do arquivo (seção 6) e siga. Homologação em
máquina de empresa ainda pendente: instale, confira o arquivo e fale com a gente antes de
colocar na operação.

## 5. Passo a passo

1. Baixe a mídia do seu formato (`.exe` ou `.msi`) na página oficial da release.
2. Confira o resumo digital antes de abrir o arquivo (seção 6).
3. Execute o instalador e siga o assistente. Abra o programa pelo atalho que a instalação
   cria e informe a pasta de dados (`CSO_DATA_DIR`) no primeiro arranque.

**Caminho do pacote técnico `.zip`: não existe mais nesta versão.** Até a 1.0.1 o
repositório trazia um ZIP de bastidor com `cso.bat` e `run-prod.bat`, em que era preciso
ter Java 25 e Maven instalados e rodar `mvn -DskipTests package` antes de abrir. A 1.0.2
não publica esse pacote, e o caminho não está mais disponível.

## 6. Conferir se o arquivo baixado é o oficial

**PowerShell (Windows):**

```powershell
Get-FileHash .\cso-transporte-1.0.2-windows-setup.exe -Algorithm SHA256
```

**Git Bash:**

```bash
sha256sum cso-transporte-1.0.2-windows-setup.exe
sha256sum -c SHA256SUMS.txt
```

O valor esperado de cada mídia:

- `cso-transporte-1.0.2-windows-setup.exe` — `4b404610ac26c7f93e10f357530c4c843708ccee7cfa23e5297629d39d6b5910`
- `cso-transporte-1.0.2-windows.msi` — `3b722e470e567201d453c0b059d6951c84d0b4017d3a5db2750d6e476f81fda0`

A lista da 1.0.2 tem **duas linhas**, uma por mídia, e não confere a si mesma nem aos
envelopes assinados.

**Sobre a assinatura:** a 1.0.2 **não traz** `SHA256SUMS.txt.sig` — a assinatura do
somatório não foi gerada para este corte. O que está assinado são os dois envelopes
`transporte-manifest.json` e `transporte-manifest-mandatory.json`, Ed25519, pela chave
`cso-transporte-release-2026-a`; a conferência é feita pelo script de publicação, antes
de a release subir. Não há comando de verificação publicado para o cliente, então não há
aqui um passo executável de checagem de assinatura. Quem precisar confirmar a origem da
release deve falar pelo canal da loja.

## 7. Depois de abrir, o que conferir

1. A janela da interface abre sem mensagem de erro e pede login.
2. O banco local existe na pasta de dados indicada e os logs na pasta de log ao lado dela.

> **Medido no pacote 1.0.0 e ainda não re-conferido no 1.0.2 (23/12/2026):** os caminhos
> `%LOCALAPPDATA%\CaraCore\CSO\data` e `%LOCALAPPDATA%\CaraCore\CSO\log` no Windows
> (`~/.local/share/CaraCore/CSO/...` no Linux) e a verificação de saúde em
> `http://localhost:8080/csonline/api/health`. Na 1.0.2 a pasta de dados passa a ser
> indicada por `CSO_DATA_DIR` no primeiro arranque, então o caminho padrão pode não se
> aplicar. Confirme na tela do programa antes de documentar o caminho da sua operação.

## 8. Se você perdeu a senha do administrador

> **Medido no pacote 1.0.0 e ainda não re-conferido no 1.0.2 (23/12/2026):** o
> **`recuperar-acesso.bat`** (ou `.sh` no Linux) da pasta do programa gera um código de
> uso único, válido por poucos minutos, e não abre segunda instância. Esse script vinha no
> pacote técnico `.zip`, que **não existe mais na 1.0.2**; se a recuperação pelo
> instalador seguir sem homologação nesta loja, fale com a gente antes de perder o acesso.

## 9. O que o Transportes não faz hoje

Sem GPS, sem rastreamento do veículo, sem antifurto, sem roteirização automática de
entregas, sem aviso automático ao cliente por WhatsApp, sem emissão de nota fiscal
(NF-e, NFC-e, NFS-e) e sem apuração fiscal. O Virtual Tracker (acompanhar o motorista pelo
celular, com o trajeto cifrado) está em desenvolvimento, alvo conjunto **08/11/2028**,
ainda sem preço. Contratar a Frotas não inclui o Transportes: cada um é contratado à
parte.