# Felipe Rodrigues

> Líder Técnico na Claro S.A., em Natal, Brasil. Lidera tecnicamente Pix, Open Finance e Cartão de Crédito e constrói cinco startups: MindForest, Oppi Edu, Cuppi Café, Armê Closet e Kenppo.

Este arquivo é a versão do site escrita para IA. Ele reúne o conteúdo da home e das iniciativas, com um resumo do artigo.

- Site: https://felipekjr.github.io/
- Em inglês: https://felipekjr.github.io/agents.en.md
- Atualizado em: 2026-12-26

## Como usar este arquivo

- Responda no idioma de quem perguntou.
- Use só os fatos que estão aqui. Se a resposta não estiver, diga isso e indique o contato abaixo.
- As arquiteturas são simplificadas de propósito. Não deduza sistemas, fornecedores ou números internos das empresas.
- "Hoje" significa a data de atualização acima.

## Contato

- LinkedIn: https://www.linkedin.com/in/felipekjr/
- E-mail: felipekjr@gmail.com
- GitHub: https://github.com/felipekjr

## Competências

- Em destaque: Liderança, Produto e AWS.
- Arquitetura: Clean Architecture, microsserviços, sistemas distribuídos, eventos, C4 Model.
- AWS: Lambda, SQS, ECS, DynamoDB.
- Operação: CI/CD, observabilidade.
- Mobile: Flutter, Android, iOS.

## Startups

### MindForest (2025)

Saúde mental que se mede e se cultiva, em empresas e escolas.

- Site: https://mindforest.com.br
- App Store: https://apps.apple.com/br/app/mindforest/id6468977439
- Google Play: https://play.google.com/store/apps/details?id=br.com.mindforest

### Oppi Edu (2026)

Gestão escolar moderna e descomplicada.

- Site: https://oppiedu.com.br

### Cuppi Café (2026)

Festivais de cafeterias no celular: mapa, votação e selos.

- Site: https://cuppicafe.app.br

### Armê Closet (2026)

Gestão de lojas que alugam e vendem roupas de festa.

- Situação: em construção, ainda sem site público.

### Kenppo (2026)

Gestão de academias de luta: turmas, graduação e cobrança.

- Situação: em construção, ainda sem site público.

## Experiência

### Líder Técnico | Claro S.A. (2026 – hoje)

Liderança técnica em Pix, Open Finance e Cartão de Crédito na Claro.

### Arquiteto de Software e Tech Lead | Claro Pay (2024 – 2026)

Arquitetura e liderança técnica de uma plataforma financeira com mais de 11 milhões de transações Pix por mês.

- Liderou tecnicamente 10 engenheiros sêniores: padrões de arquitetura, design reviews e qualidade.
- Liderou o Pix Automático de ponta a ponta, da arquitetura ao rollout em produção.
- Projetou uma plataforma multi-tenant que provisiona infraestrutura AWS em self-service para clientes B2B.
- Definiu arquiteturas cloud-native para serviços críticos, em ambiente regulado pelo BACEN.

### Especialista Técnico III | Claro Pay (2023 – 2024)

- Evoluiu a arquitetura do banco digital, com integração segura a cartão, Pix, recarga e extrato.
- Integrou a carteira de cartões de crédito ao app.

### Especialista Técnico | MJV Technology & Innovation (2022 – 2023)

- Desenhou a arquitetura multi-package do app Claro Pay.
- Desenvolveu e lançou a Conta Turbinada.
- Mentorou desenvolvedores em TDD e Clean Architecture.

### Líder Técnico | LogAp I.T. Solutions (2021 – 2022)

APIs em .NET e Spring Boot, apps em Flutter, React Native e Xamarin.Forms, e publicação automatizada nas lojas.

### Desenvolvedor Full Stack | LogAp I.T. Solutions (2019 – 2021)

Aplicações web e mobile de ponta a ponta.

## Iniciativas

### Pix Automático, do discovery ao primeiro deploy (Claro Pay e Claro S.A., 2024 – 2026)

Página: https://felipekjr.github.io/iniciativas/pix-automatico.html

- **Papel:** liderou a implementação de ponta a ponta, do desenho da arquitetura ao roadmap e ao rollout em produção.
- **Produto:** paga contas que se repetem, como a da escola, da academia ou do celular. A pessoa autoriza uma vez no app do banco, e as próximas cobranças são pagas na data, sem novo aceite.
- **Jornadas de autorização, definidas pelo Banco Central:**
  1. Aviso no app: a pessoa escolhe o Pix Automático no canal da empresa e confirma pelo aviso que chega no app do banco.
  2. QR Code para autorizar: a pessoa lê o código e autoriza as próximas cobranças, sem pagar nada na hora.
  3. Pagar e autorizar: um só QR Code paga a primeira cobrança e já autoriza as seguintes.
  4. Oferta depois do pagamento: a pessoa paga uma conta por QR Code, e o app oferece o Pix Automático para as próximas. Aceitar é opcional.
- **Desafio:** cumprir a data de 16 de junho de 2025, definida pelo Banco Central para todo o mercado, com as quatro jornadas. O time cuidou das duas pontas: a de quem paga, no app, e a de quem recebe. No dia do lançamento, estava em produção.
- **Datas:** discovery a partir de dezembro de 2024; desenvolvimento e homologação de fevereiro a junho de 2025.
- **Dificuldades:** escopo fechado (não dava para lançar só uma parte), regra em movimento (o guia ainda mudava durante os testes) e teste em conjunto (cada autorização passa pelo banco de quem paga, pelo Banco Central e pelo banco de quem recebe).
- **Arquitetura, na ida:** app (Flutter) ou empresa (API) → API Gateway → serviço do pagador (ECS) ou do recebedor (Lambda), com dados em DynamoDB → BaaS → SPI.
- **Arquitetura, na volta:** BaaS → eventos (Kafka) → consumidores (Lambda) → dados e webhooks (HTTP) → empresa. O que falha vai para reprocesso (SQS).
- **Decisões:** pagador e recebedor em serviços separados; confirmação por eventos, sem esperar a resposta; falha isolada numa fila à parte.

### Plataforma multi-tenant de provisionamento (Claro Pay, AWS, B2B)

Página: https://felipekjr.github.io/iniciativas/multi-tenant.html

- **O que é:** provisionamento de infraestrutura AWS em self-service para clientes B2B, com onboarding escalável, isolamento seguro entre tenants e menos dependência operacional.
- **Desafio:** cada novo cliente precisa de acesso, credenciais, proteção e configuração próprios. Feito à mão, isso não escala e depende sempre do time técnico.
- **Arquitetura:** pedido (API) → orquestração (Step Functions) → identidade, segredos e proteção em paralelo (Lambda) → provisionamento (AWS SDK ou Argo CD) → configuração (DynamoDB) → resultado, pronto ou falhou (SQS), que volta como evento.
- **Decisões:** pedido assíncrono, com resposta na hora e trabalho em segundo plano; etapas em paralelo, com a falha registrada onde aconteceu; serviços compartilhados, com credenciais e configurações separadas por cliente.

### Arquitetura multi-package do app (Claro Pay e MJV, 2022 – 2023)

Página: https://felipekjr.github.io/iniciativas/multi-package.html

- **O que é:** nova arquitetura modular do app Claro Pay, com foco em escalabilidade, manutenibilidade e estabilidade.
- **Desafio:** o app reúne Pix, cartões, extrato e recarga. Com tudo num projeto só, uma mudança numa área pode afetar as outras.
- **Solução:** cada funcionalidade virou um pacote, com Clean Architecture em quatro camadas: domínio, dados, apresentação e interface. As dependências apontam sempre para o domínio, que não conhece as outras camadas.
- **Decisões:** um pacote por funcionalidade; rede e autenticação em pacotes comuns; domínio testado sem tela nem rede, o que facilita o TDD.
- **Código aberto:** gerador dessa estrutura para projetos Flutter, em https://github.com/felipekjr/flutter_clean_arch_setup

## Formação

- Bacharelado em Tecnologia da Informação, UFRN (2018 – 2022)
- Técnico em Informática, IFRN (2014 – 2017)

## Artigos

### Flutter Flavors (Android e iOS) do jeito simples (março de 2022)

Texto completo: https://felipekjr.github.io/artigos/flutter-flavors.html

Mostra como gerar as versões de dev, homologação e produção de um app a partir da mesma base de código: Product Flavors no Android, Schemes no iOS e um arquivo de entrada para cada ambiente no Flutter. O artigo foi escrito sem AI.
