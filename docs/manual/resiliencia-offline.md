# Resiliência Offline

## O que significa em cada produto

**Gestão de Frotas** é uma aplicação web: a operação depende de conexão. Se a internet
cair, a Frotas não registra venda, abastecimento ou manutenção fora do ar — não há fila
offline nesta frente.

**Gestão de Transportes** roda no computador da empresa, com a base em SQLite na pasta do
usuário. O trabalho de entregas, couriers, clientes e preços continua com a internet
desligada; a conexão só é necessária para baixar atualizações e para os recursos que
falam com serviços externos.

## Como o Transportes se comporta sem conexão

1. Os dados operacionais ficam no arquivo local (`%LOCALAPPDATA%\CaraCore\CSO\data`), e
   não em um servidor de terceiros.
2. Cadastro, consulta e lançamento são processados na própria máquina.
3. O aviso de "nova versão" fica quieto quando a internet não responde: a falha dessa
   consulta é ignorada de propósito, porque ela não é caminho crítico de nada. O programa
   segue aberto na versão já instalada.

## O que ainda não existe

O **Virtual Tracker** (acompanhar o motorista pelo celular, com trajeto cifrado) está em
desenvolvimento, com alvo conjunto em **08/11/2028**, e **não tem fila offline**
anunciada: a proposta dele é autenticação, presença e retransmissão cifrada, com o
histórico e o mapa guardados no computador da loja. Nada disso está na release 1.0.0.

## Recomendações de implantação

1. Definir rotina de cópia de segurança da pasta de dados, com periodicidade escrita no
   contrato de operação. Nesta 1.0.0 não foi medido nenhum backup automático do
   aplicativo.
2. Testar, antes de depender do sistema no dia a dia, o que a sua operação perde quando
   a conexão cai — e combinar com a equipe como registrar nesse intervalo.
3. Conferir a integridade do pacote antes de instalar (SHA-256 e assinatura), conforme a
   seção 5 de [Instalação e Configuração](instalacao.md).
