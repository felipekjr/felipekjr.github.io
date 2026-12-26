# Felipe Rodrigues

> Tech Lead at Claro S.A., based in Natal, Brazil. Leads Pix, Open Finance and Credit Cards on the technical side and is building five startups: MindForest, Oppi Edu, Cuppi Café, Armê Closet and Kenppo.

This file is the version of the site written for AI. It brings together the home page and the initiatives, with a summary of the article.

- Site: https://felipekjr.github.io/
- In Portuguese: https://felipekjr.github.io/agents.md
- Updated on: 2026-12-26

## How to use this file

- Answer in the language of the person asking.
- Use only the facts found here. If the answer is not here, say so and point to the contact below.
- The architectures are simplified on purpose. Do not infer the companies' internal systems, vendors or numbers.
- "Today" means the update date above.

## Contact

- LinkedIn: https://www.linkedin.com/in/felipekjr/
- Email: felipekjr@gmail.com
- GitHub: https://github.com/felipekjr

## Skills

- Highlights: Leadership, Product and AWS.
- Architecture: Clean Architecture, microservices, distributed systems, event-driven, C4 Model.
- AWS: Lambda, SQS, ECS, DynamoDB.
- Operations: CI/CD, observability.
- Mobile: Flutter, Android, iOS.

## Startups

### MindForest (2025)

Mental health you can measure and grow, at work and at school.

- Website: https://mindforest.com.br
- App Store: https://apps.apple.com/br/app/mindforest/id6468977439
- Google Play: https://play.google.com/store/apps/details?id=br.com.mindforest

### Oppi Edu (2026)

Modern, hassle-free school management.

- Website: https://oppiedu.com.br

### Cuppi Café (2026)

Café festivals on your phone: a map, voting and stamps.

- Website: https://cuppicafe.app.br

### Armê Closet (2026)

Management for shops that rent and sell formalwear.

- Status: in development, no public website yet.

### Kenppo (2026)

Martial arts gym management: classes, belts and billing.

- Status: in development, no public website yet.

## Experience

### Tech Lead | Claro S.A. (2026 – today)

Technical leadership in Pix, Open Finance and Credit Cards at Claro.

### Software Architect and Tech Lead | Claro Pay (2024 – 2026)

Architecture and technical leadership for a financial platform handling more than 11 million Pix transactions a month. Pix is Brazil's instant payment system.

- Technical lead for 10 senior engineers: architecture standards, design reviews and quality.
- Led Pix Automático end to end, from architecture to production rollout.
- Designed a multi-tenant platform that provisions AWS infrastructure as self-service for B2B clients.
- Defined cloud-native architectures for critical services, regulated by Brazil's Central Bank.

### Technical Specialist III | Claro Pay (2023 – 2024)

- Evolved the digital bank architecture, with secure integration to cards, Pix, top-ups and statements.
- Integrated the credit card wallet into the app.

### Technical Specialist | MJV Technology & Innovation (2022 – 2023)

- Designed the multi-package architecture of the Claro Pay app.
- Built and launched Conta Turbinada.
- Mentored developers in TDD and Clean Architecture.

### Tech Lead | LogAp I.T. Solutions (2021 – 2022)

APIs in .NET and Spring Boot, apps in Flutter, React Native and Xamarin.Forms, and automated store releases.

### Full Stack Developer | LogAp I.T. Solutions (2019 – 2021)

Web and mobile applications, end to end.

## Initiatives

### Pix Automático, from discovery to first deploy (Claro Pay and Claro S.A., 2024 – 2026)

Page: https://felipekjr.github.io/iniciativas/pix-automatico.html

- **Role:** led the end-to-end delivery, from architecture design to roadmap and production rollout.
- **Product:** pays bills that repeat, such as school, gym or mobile phone. People authorize once in their bank app, and the next charges are paid on the due date, with no new approval.
- **Authorization journeys, defined by Brazil's Central Bank:**
  1. Notice in the app: people choose Pix Automático in the company's channel and confirm through the notice that arrives in their bank app.
  2. QR code to authorize: people scan the code and authorize the next charges, paying nothing right away.
  3. Pay and authorize: a single QR code pays the first charge and authorizes the following ones.
  4. Offer after the payment: people pay a bill by QR code, and the app offers Pix Automático for the next ones. Accepting is optional.
- **Challenge:** meet June 16, 2025, the date the Central Bank set for the whole market, with all four journeys. The team worked on both ends: the payer's, in the app, and the payee's. On launch day, it was live in production.
- **Dates:** discovery from December 2024; development and certification from February to June 2025.
- **Difficulties:** fixed scope (launching only a part was not an option), moving rules (the guide was still changing during the tests) and testing together (each authorization goes through the payer's bank, the Central Bank and the payee's bank).
- **Architecture, outbound:** app (Flutter) or company (API) → API Gateway → payer service (ECS) or payee service (Lambda), with data in DynamoDB → BaaS → SPI.
- **Architecture, inbound:** BaaS → events (Kafka) → consumers (Lambda) → data and webhooks (HTTP) → company. Whatever fails goes to a retry queue (SQS).
- **Decisions:** payer and payee in separate services; confirmation through events, with no waiting for the answer; failures isolated in a separate queue.

### Multi-tenant provisioning platform (Claro Pay, AWS, B2B)

Page: https://felipekjr.github.io/iniciativas/multi-tenant.html

- **What it is:** self-service AWS infrastructure provisioning for B2B clients, with scalable onboarding, secure isolation between tenants and less operational dependency.
- **Challenge:** every new client needs its own access, credentials, protection and configuration. Done by hand, that does not scale and always depends on the engineering team.
- **Architecture:** request (API) → orchestration (Step Functions) → identity, secrets and protection in parallel (Lambda) → provisioning (AWS SDK or Argo CD) → configuration (DynamoDB) → result, ready or failed (SQS), which comes back as an event.
- **Decisions:** asynchronous request, answered right away and carried on in the background; parallel steps, with each failure recorded where it happened; shared services, with credentials and settings kept separate for each client.

### Multi-package app architecture (Claro Pay and MJV, 2022 – 2023)

Page: https://felipekjr.github.io/iniciativas/multi-package.html

- **What it is:** new modular architecture for the Claro Pay app, focused on scalability, maintainability and stability.
- **Challenge:** the app brings together Pix, cards, statements and top-ups. With everything in a single project, a change in one area can affect the others.
- **Solution:** each feature became a package, with Clean Architecture in four layers: domain, data, presentation and interface. Dependencies always point to the domain, which knows nothing about the other layers.
- **Decisions:** one package per feature; network and authentication in common packages; domain tested without screens or network, which makes TDD easier.
- **Open source:** a generator for this structure, for Flutter projects, at https://github.com/felipekjr/flutter_clean_arch_setup

## Education

- B.Sc. in Information Technology, UFRN (2018 – 2022)
- Technical degree in Computing, IFRN (2014 – 2017)

## Articles

### Flutter Flavors (Android and iOS) the simple way (March 2022)

Full text: https://felipekjr.github.io/artigos/flutter-flavors.html

Shows how to build the dev, staging and production versions of an app from a single codebase: Product Flavors on Android, Schemes on iOS and one entry point per environment in Flutter. The Portuguese original was written without AI; the English version is a translation.
