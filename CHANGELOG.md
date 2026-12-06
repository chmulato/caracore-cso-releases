# Changelog - CaraCore CSO Loja

Este arquivo registra alterações relevantes da loja e da documentação de publicação.

## 2026-12-06 - Páginas publicadas alinhadas ao pacote 1.0.0 (`docs/`)

### O que fechou

1. As páginas da vitrine deixaram de negar o download do Transportes. `docs/index.html`,
   `docs/disponibilidade.html`, `docs/tecnologia.html` e `docs/canal-feedback.html` passam
   a dizer o que está medido: a release `v1.0.0` de 06/12/2026 (`draft: false`,
   `prerelease: false`), o ZIP de 33.300.657 bytes com SHA-256
   `b6c701cffef61a18206502169afe5bf8a57242fc5327df5f2a4c697424e23783`, o `SHA256SUMS.txt`
   (92 B) e a assinatura `.sig` (64 B), e o canal `transporte` respondendo `200` com `1.0.0`.
2. Manual reescrito contra a medição: `docs/manual/instalacao.md` descreve o que se baixa
   (ZIP, não instalador), o que a máquina precisa ter (**Java 25**, porque o pacote publicado
   não traz `runtime/` nem artefato compilado), os lançadores (`cso.bat` para janela,
   `run-prod.bat`/`.sh` para navegador em `http://localhost:8080`), a pasta de dados
   (`%LOCALAPPDATA%\CaraCore\CSO\data`, arquivo `csonline.db`), a verificação de saúde
   (`/csonline/api/health`), o arquivo de senha inicial (`data\primeiro-acesso.txt`) e a
   contingência por `recuperar-acesso.bat`.
3. `docs/manual/README.md`, `protecao-dados.md` e `resiliencia-offline.md` separaram os dois
   produtos, que antes eram tratados como um só desktop: **Frotas** é web, com PostgreSQL na
   nuvem da Cara Core e sem fila offline; **Transportes** é local, com SQLite na máquina da
   empresa. As versões registradas são as medidas nas oficinas: Frotas Java 21 / Quarkus
   3.8.2 (`caracore-cso-quarkus`) e Transportes Java 25 / Quarkus 3.32.3 / JavaFX 21.0.1 no
   módulo de janela (`caracore-cso-transportes`).

### Promessas que saíram por não terem evidência

4. **Criptografia de dados em repouso**: retirada. Não existe implementação de cifra do
   banco nas fontes principais do Transportes, então o `csonline.db` é legível por quem tem
   acesso à pasta — o manual agora diz isso e manda restringir o computador da operação.
5. **Backup automático**: a frase "rotinas de backup local" saiu; não foi medido nenhum
   backup automático na 1.0.0. O `retencao.bat` é retenção (e roda em simulação por padrão),
   não cópia de segurança.
6. **"Validação CVE em 01/04/2026 sem ocorrências"**: removida do manual — não há medição
   anexada a essa data. No lugar ficou a conferência provável do pacote (SHA-256 + Ed25519).
7. **Roteirização automática, mapa e rastreamento**: continuam fora da copy. Não há classe
   `Rota` nem medição de otimização na oficina, e o Virtual Tracker segue em desenvolvimento
   com alvo conjunto **08/11/2028**.

### Rastreabilidade

8. `docs/sitemap.xml`: os **5** `<lastmod>` passam a **2026-12-06** — são as 5 URLs do mapa
   e todas foram tocadas neste lote (`/`, `disponibilidade.html`, `tecnologia.html`,
   `canal-feedback.html` e `manual/`, esta última pelos `.md` que o Docsify renderiza).
9. Fecha o item 12 do bloco anterior ("Fora desta passada").
10. Nada foi alterado nas oficinas `caracore-cso-quarkus` e `caracore-cso-transportes` — a
    leitura nelas foi somente para medir. Nenhuma etiqueta, release, deploy ou variável de
    ambiente foi criada ou tocada, e nenhum comando foi executado no Railway.

## 2026-12-06 - Vitrine Comercial Unificada da Família CSO (Opção A)

### Decisão

1. Registrada a **Opção A**: `caracore-cso-releases` é a vitrine comercial única dos **dois** produtos comerciais da linha CSO — Gestão de Frotas (`cso`) e Gestão de Transportes (`transporte`) — apresentados lado a lado, cada um com seu canal de atualização e seu repositório de releases. As oficinas não levam copy de loja.

### Vitrine (`README.md`)

2. `README.md` reestruturado: tabela comparativa das duas frentes, seção por produto, contrato do canal de atualização e o ritual de verificação de integridade com comandos pronta-cola (Windows PowerShell e Git Bash/Linux/macOS).
3. Publicados os links medidos nesta data (`200`/`404`/`405` de cada rota, `GET /q/health` = `UP`), a release `v1.0.0` do Transporte com os três assets e seus SHA-256, e a **chave pública Ed25519 oficial** usada na conferência.
4. Identidade preservada: Cara Core Informática (Campo Largo, PR), local-first com verificação SHA-256 / Ed25519, licença proprietária institucional, canais de suporte e o hostname legado `*.up.railway.app` fora das URLs públicas.

### Verificação de integridade (medida, não presumida)

5. SHA-256 do `.zip` conferido por **quatro vias independentes**: resposta do canal, `SHA256SUMS.txt` publicado, campo `digest` do próprio GitHub e `sha256sum` local do arquivo baixado — todas `b6c701cf…24e23783`.
6. Achado do ensaio: o `SHA256SUMS.txt` publicado termina em **CRLF**, então `sha256sum -c SHA256SUMS.txt` falha no Git Bash procurando `cso-transporte-1.0.0.zip\r`. A vitrine publica a forma que funciona — `tr -d '\r' < SHA256SUMS.txt | sha256sum -c -` → `OK` — e explica o porquê.
7. Assinatura conferida offline: `openssl dgst -verify` da pública oficial sobre `SHA256SUMS.txt` → **`Verified OK`**; a pública antiga inválida devolve `Verification failure`, o que descarta conferência vazia.
8. Varredura do artefato publicado: 1.134 arquivos / 42,8 MB, **0** chaves privadas PEM, credenciais de evidência redigidas (`login-admin.json` = `eyJ<redigido-A59>`) e os 2 JWT restantes são estruturas de teste (`alg HS256`, `sub ADMIN`, `exp 9999999999`).

### Correção de copy

9. O pacote `cso-transporte-1.0.0.zip` **não é instalador**: é o projeto completo com lançadores (`run-prod.bat`/`.sh`, `cso.bat`, `run.bat`, `base-isolada.bat`, `recuperar-acesso.*`, `retencao.bat`). A vitrine diz isso com as entradas medidas; `.exe`/`.msi` seguem sem publicação.
10. `AGENTS.md` ganha o estado datado de 2026-12-06 e a regra 3 (promessa amarrada ao artefato baixável); o estado de 17/10/2026 fica marcado como **histórico**, sem reescrita.
11. `PUBLICACAO_CHECKLIST.md` corrigido onde contradiz a casa: caminho do clone (`D:/onedrive/dev/…`) e branch (`main` → `master`), com aviso de que a etiqueta e a release dos passos 3/5/6 só se executam sob autorização.

### Fora desta passada

12. As páginas publicadas em `docs/` (`index.html`, `disponibilidade.html`, `tecnologia.html`) ainda trazem a copy de 17/10/2026 sobre indisponibilidade de download. Realinhamento da Pages é passada própria, autorizada à parte. — **Fechado no mesmo dia**, no bloco "Páginas publicadas alinhadas ao pacote 1.0.0 (`docs/`)" acima.
13. Nenhuma release, etiqueta ou variável de ambiente foi criada ou alterada aqui; nenhum comando de deploy foi executado.

## 2026-10-17 - Transportes com Virtual Tracker: alvo conjunto

### Relay sem dados de trajeto em Frotas

- Decisão confirmada: E2EE celular-desktop, com chave privada de descriptografia somente na instalação do cliente. Frotas conecta/encaminha, não lê ou armazena posições, rotas, informações de trânsito ou envelopes de telemetria.
- Home e tecnologia refletem a proposta de soberania. Critérios do plano incluem ausência de persistência em logs/APM/proxy/cache/filas e limites de memória/banda/conexões do relay. Capacidade ainda em planejamento, não implementada.

### Rastreabilidade do plano

- A oficina Transportes consolidou o backlog mestre integrado INT-01..21, em seis etapas E0–E5, com dependências, donos por oficina e aceites vinculados às promessas da home.
- As 10 sprints de evolução local não equivalem ao total do lançamento. Prova de viabilidade móvel e estimativa/capacidade antecedem o compromisso de execução; oferta/publicação dependem de homologação.
- Planejamento apenas: nenhuma tarefa de GPS/integração concluída e nenhuma nova promessa comercial adicionada.

### Clareza comercial e contato

- Benefício no título: organizar entregas e acompanhar deslocamentos pelo celular; explicação simples dos papéis de Frotas, Transportes e Virtual Tracker.
- CTA principal “Conversar sobre minha operação” abre WhatsApp com mensagem de interesse preenchida; CTA secundário explica o funcionamento. E-mail e Telegram permanecem como alternativas com links diretos na página de contato.
- Detalhes de arquitetura ficam na página de tecnologia. Data-alvo, estágio de desenvolvimento, limites de conexão/localização e ausência de contratação antecipada continuam explícitos.

1. Decisão explícita do responsável: lançamento-alvo conjunto de Gestão de Transportes e Virtual Tracker em **08/11/2028**, substituindo a previsão de VT após dezembro de 2028, sem janela confirmada. É mudança de planejamento, não entrega ou homologação.
2. Home reposicionada para o produto da oficina Transportes; Frotas Web aparece como aplicação complementar disponível. Removidos cards de preço Frotas para não sugerirem preço de Transportes/VT.
3. Virtual Tracker definido como capacidade de integração e localização, não terceiro produto. Interface/hop em Frotas e histórico/mapa em Transportes; localização online-only, sem fila no celular.
4. Download, tecnologia, feedback e rodapés alinhados ao mesmo alvo, com preço/pacotes indefinidos e sem oferta antecipada. Contador não anuncia disponibilidade automaticamente ao atingir a data.
5. Esta revisão não implementa GPS/integração nem publica instalador. Publicação da vitrine depende de commit/push e deploy separados.

## 2026-09-29 - Roadmap alinhado à fila empresarial

### Loja
1. As páginas de home, download, tecnologia e feedback informam a janela FRO de **08/abr–dez/2027** e o freeze do Momento 1 em **08/11/2026**.
2. A home esclarece que Frotas já está no ar, que o freeze não é um novo lançamento e que o escopo FRO ainda não está disponível. Momento 2/PWA fica para depois de dez/2028, sem janela confirmada.

## 2026-09-05 - Home de conversão (Frotas hoje)

### Loja
1. Home reescrita para vender o que existe agora: hero com um H1, dois CTAs e “já tem conta”.
2. Seções de valor, “para quem é” e planos em cards — stack e 2028 saíram do topo.
3. Sem depoimento inventado e sem percentual de economia. GPS e Transportes ficam no bloco “ainda não está no contrato”.
4. `AGENTS.md` e `.cursor/rules/project-memory.mdc` descrevem a home de conversão para outras IAs.

---

## 2026-09-05 - Loja única e CSO unificado em 2028

### Loja
1. Copy da home, download, tecnologia e feedback: esta Pages é a loja das **duas** frentes; em **08/11/2028** Frotas + Transportes passam a ser **um só CaraCore CSO**.
2. Rodapé único em todas as páginas: Frotas disponível · completar frota 1º trim. 2027 · CSO único 08/11/2028 · GPS fora do contrato de hoje.
3. Cards Equipe e Operação alinham o que a Frotas já entrega (troca de perfil pelo ADMIN; KM no abastecimento/viagem; veículo inativo).
4. Transportes continua em Garagem — sem instalador e sem novidade de download. Contratar a Frotas hoje não inclui o desktop.

---

## 2026-05-21 - Ciclo de qualidade e progresso da oficina

### Progresso da oficina
1. Suite de testes backend zerada: 331 / 331 testes, 0 falhas (era 190 / 200).
2. Plano de casos de uso concluído: UC-01 a UC-10 todos implementados.
3. ATO 1 do Protocolo Amarelinha (Geometria): sequência obrigatória de 5 checkpoints implementada e testada.
4. Testes frontend Vitest: 34 / 34 green.
5. Flyway expandido: V1-V13 (13 migrações ativas).

### Segurança
1. Validação CVE em 2026-05-21 sem ocorrências críticas.
2. Validação CVE em 2026-05-21 sem ocorrências de alta severidade.

### Documentação
1. CHANGELOG.md, README.md: atualizados.
2. Loja: evo-roadmap-footer atualizado com milestones de maio/2026.

---

## 2026-04-01 - Atualização de vitrine para publicação

### Inclusões
1. Banner de pré-lançamento com data oficial da versão 1.0.0 (08/11/2028) na página inicial.
2. Chamada para demonstração na matriz institucional.
3. Página de download com orientação de instalação e verificação de integridade SHA-256.
4. Canal de feedback com rotas para e-mail, WhatsApp e Telegram.
5. Publicação do manual em estrutura Docsify.

### Ajustes
1. Revisão da comunicação institucional sobre segurança de dados locais em SQLite.
2. Consolidação da relação entre loja e matriz para apresentação e consultoria.

### Segurança
1. Validação CVE em 2026-04-01 sem ocorrências críticas.
2. Validação CVE em 2026-04-01 sem ocorrências de alta severidade.
