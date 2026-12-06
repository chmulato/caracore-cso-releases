# Instalação e uso dos dois produtos CSO

São duas aplicações: a **Gestão de Frotas** roda no navegador, sem instalar nada; a
**Gestão de Transportes** roda no computador da empresa e chega por dois caminhos:
o **instalador** do seu sistema (Windows ou Linux) ou o **pacote ZIP portable**,
para quem prefere descompactar e abrir sem instalar.

## 1. Gestão de Frotas — não se instala

1. Acesse https://cso.caracore.com.br/ no navegador (computador ou celular).
2. Entre com a sua conta ou comece grátis no formulário de cadastro.
3. Não há instalador, pasta de programa ou arquivo local de banco para a Frotas: o
   dado fica no servidor da Cara Core e a operação precisa de conexão.

## 2. Gestão de Transportes — o que você baixa

A versão **1.0.0** está publicada em
https://github.com/chmulato/caracore-transporte-releases/releases/tag/v1.0.0 com cinco
arquivos de programa e dois de conferência:

| Arquivo | O que é |
|---|---|
| `cso-transporte-1.0.0-windows-setup.exe` | instalador do Windows (103.462.912 bytes) |
| `cso-transporte-1.0.0-windows.msi` | instalador alternativo do Windows, no formato MSI (102.868.212 bytes) |
| `cso-transporte-1.0.0-linux-amd64.deb` | instalador do Linux no formato Debian (106.821.814 bytes) |
| `cso-transporte-1.0.0-linux-x86_64.rpm` | instalador do Linux no formato RPM (106.883.737 bytes) |
| `cso-transporte-1.0.0.zip` | o pacote portable: a árvore do projeto com os lançadores (33.300.657 bytes, 42,8 MB descompactado, sem o programa compilado) |
| `SHA256SUMS.txt` | lista com o resumo digital (SHA-256) dos cinco arquivos de programa |
| `SHA256SUMS.txt.sig` | assinatura Ed25519 dessa lista, para conferir que ela é oficial |

Não há artefato para macOS na 1.0.0. O `.deb` foi aberto e conferido nesta loja: o
programa e o ambiente de execução vão dentro dele, sem pedir ferramentas de
programador. Os demais instaladores saem da mesma linha de empacotamento e seguem
sem abertura nesta loja.

## 3. O que é preciso ter na máquina

**Pelo instalador:** nada além do próprio instalador — não se pede Maven nem Java
instalado. Homologação em máquina de empresa ainda pendente: instale, confira o
arquivo (seção 5) e fale com a gente antes de colocar na operação.

**Pelo ZIP portable (Windows 10 ou 11, 64 bits, ou Linux):**

1. **Java 25** e **Maven** instalados. O ZIP não traz o ambiente Java embutido nem
   o programa compilado: na primeira subida, o lançador avisa e pede
   `mvn -DskipTests package` na pasta do programa. Se o Java faltar, o próprio
   lançador avisa.
2. Espaço em disco: o conteúdo descompactado ocupa cerca de 42,8 MB. O banco de
   dados da empresa cresce com o uso e fica separado, na pasta de dados do usuário.

## 4. Passo a passo

1. Baixe os arquivos da página oficial da release.
2. Confira o resumo digital antes de abrir qualquer um (seção 5).

**Pelo instalador:** execute o arquivo do seu sistema e siga o assistente. Abra o
programa pelo atalho que a instalação cria.

**Pelo ZIP portable:**

1. Descompacte o ZIP em uma pasta sua, por exemplo `C:\CaraCore\CSO-Transporte`.
2. Na primeira vez, gere o programa: abra um terminal nessa pasta e rode
   `mvn -DskipTests package`. Sem esse passo, os lançadores respondem que o artefato de
   produção não foi encontrado e param — é o aviso de que a montagem ainda não foi feita.
3. Nessa pasta, dê dois cliques em **`cso.bat`** — ele sobe o programa, abre a janela
   da interface e fecha tudo quando você fecha a janela. Se preferir usar o navegador
   de sempre, use **`run-prod.bat`** e abra `http://localhost:8080`.

**Na primeira subida, em qualquer caminho**, o programa cria o usuário
**administrador**. Se você não definiu senha nenhuma, ele gera uma e grava em
**`data\primeiro-acesso.txt`**, na pasta do programa: entre com essa senha e troque-a
na tela que aparece (a troca é obrigatória). Guarde também o conteúdo de
**`data\recuperacao-admin.txt`** — é a chave que resgata o acesso se a senha se perder.

## 5. Conferir se o arquivo baixado é o oficial

**PowerShell (Windows):**

```powershell
Get-FileHash .\cso-transporte-1.0.0.zip -Algorithm SHA256
```

**Git Bash / Linux:**

```bash
sha256sum cso-transporte-1.0.0.zip
sha256sum -c SHA256SUMS.txt
```

O valor esperado do ZIP é
`b6c701cffef61a18206502169afe5bf8a57242fc5327df5f2a4c697424e23783`.
A lista cobre os cinco arquivos de programa — os quatro instaladores e o ZIP — e não
confere a si mesma nem à assinatura.

Para conferir também a assinatura, salve a chave pública oficial em
`chave_publica.pem` e rode:

```bash
openssl dgst -verify chave_publica.pem -signature SHA256SUMS.txt.sig SHA256SUMS.txt
```

A resposta deve ser `Verified OK`. A chave pública está no `README.md` desta vitrine.

## 6. Depois de abrir, o que conferir

1. A janela da interface abre sem mensagem de erro e pede login.
2. O banco local existe em `%LOCALAPPDATA%\CaraCore\CSO\data` (arquivo `csonline.db`)
   e os logs em `%LOCALAPPDATA%\CaraCore\CSO\log`.
3. A verificação de saúde responde no endereço `http://localhost:8080/csonline/api/health`.

Se o `csonline.db` não aparece na pasta de dados, o programa não está usando a base da
empresa — confirme por qual lançador você abriu.

## 7. Se você perdeu a senha do administrador

Use **`recuperar-acesso.bat`** na pasta do programa (edição ZIP), no computador onde o
CSO roda. Ele gera um código de uso único, válido por poucos minutos, e não abre segunda
instância do programa — com o programa já fechado, nada acontece. No caminho do
instalador, a recuperação equivalente segue sem homologação nesta loja.

## 8. O que o Transportes não faz hoje

Sem GPS, sem rastreamento do veículo, sem antifurto, sem roteirização automática de
entregas, sem aviso automático ao cliente por WhatsApp e sem nota fiscal. O pacote traz
as telas de mensagens, mas o envio pelo WhatsApp ainda não está na 1.0.0. O Virtual
Tracker (acompanhar o motorista pelo celular, com o trajeto cifrado) está em
desenvolvimento, alvo conjunto **08/11/2028**, ainda sem preço. Contratar a Frotas não
inclui o Transportes: cada um é contratado à parte.
