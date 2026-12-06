# Proteção de Dados

## Onde o dado de cada produto fica

**Gestão de Frotas** guarda tudo no PostgreSQL mantido pela Cara Core, no servidor. Você
acessa pelo navegador em `https://cso.caracore.com.br/` — nada fica no computador de quem
usa.

**Gestão de Transportes** guarda tudo no computador da empresa: base SQLite em
`%LOCALAPPDATA%\CaraCore\CSO\data` (arquivo `csonline.db`) e registros de execução em
`%LOCALAPPDATA%\CaraCore\CSO\log`. Não há banco de terceiros no meio do caminho.

Este princípio tem um preço, e ele é honesto: **quem tem acesso à pasta lê a base**. No
Transportes da versão 1.0.0 não existe criptografia dos dados em repouso — o banco é
gravado como está. Por isso a restrição importante é física: controla-se quem faz login no
computador onde o programa roda.

## O que a versão 1.0.0 do Transportes faz de fato

1. **Senha de administrador.** No primeiro arranque o programa cria o usuário admin. Se
   ninguém definiu senha, ele gera uma e grava em `data\primeiro-acesso.txt`. Não existe
   senha padrão fixa embutida.
2. **Troca obrigatória no primeiro acesso.** A senha gerada não serve para sempre: na
   primeira vez, o programa exige que você escolha outra.
3. **Guarda de destino da base.** Antes de gravar, o programa confirma que o caminho da
   base é o esperado, para não escrever no lugar errado.
4. **Chave de recuperação.** Junto com a base fica `data\recuperacao-admin.txt`. Se a
   senha se perder, `recuperar-acesso.bat` usa um código de uso único, que vale poucos
   minutos e é lido na própria máquina — nada é enviado para fora.

## O que a 1.0.0 não promete

- **Cópia de segurança automática.** Não foi medida nenhuma rotina de backup embutida. O
  `retencao.bat` cuida de reter e limpar arquivos antigos, e por padrão roda em simulação;
  ele não substitui a cópia da pasta de dados.
- **Criptografia do arquivo da base.** Afirmada em versões anteriores deste manual e
  retirada agora: não há implementação dela no pacote que se baixa.
- **Perfis de acesso no Transportes.** O controle medido na interface é o de administrador.
  A divisão por papéis existe na Frotas; no desktop do Transportes ela não está na 1.0.0.

Se a sua operação exige backup automático ou dados cifrados em disco, trate isso como
ponto de contrato antes de implantar — não como recurso que já vem no pacote.

## Recomendações

1. Restringir o login no computador da operação e não compartilhar a pasta de dados.
2. Copiar a pasta `%LOCALAPPDATA%\CaraCore\CSO\data` para mídia própria, com
   periodicidade escrita, e testar a restauração de vez em quando.
3. Guardar `recuperacao-admin.txt` fora do computador onde o programa roda.
4. Conferir a integridade do pacote antes de usar (SHA-256 e assinatura), na seção 5 de
   [Instalação e Configuração](instalacao.md).

## LGPD

O tratamento de dados pessoais segue a política da Cara Core Informática:
[Política de Privacidade](https://caracore.com.br/politica/politica-privacidade.html) e
[Termos de Serviço](https://caracore.com.br/politica/termos-servico.html). Contato:
suporte@caracore.com.br.
