# Arquitetura

## Decisão aceita

Um monorepo contém duas aplicações independentes de interface e um núcleo compartilhado. Dex e Admin integram um único produto SaaS e precisam evoluir com compatibilidade entre si.

## Organização proposta

```text
apps/dex       ──┐
                ├── packages/contracts
apps/admin     ──┤
                ├── packages/ui
                └── packages/core ── infraestrutura e persistência

packages/tooling ── configurações de desenvolvimento das aplicações e pacotes
```

- **contracts:** schemas, entradas, respostas e tipos compartilhados, sem dependências de servidor ou interface.
- **core:** regras e serviços de domínio, autorização, resolução de contexto e adaptadores de persistência. Separar entradas seguras para cliente de código exclusivo do servidor; o núcleo não deve virar um único módulo que exponha toda a infraestrutura.
- **ui:** primitivas e tokens necessários às duas aplicações. Layouts completos e fluxos particulares permanecem em cada app. Não compartilhar elementos apenas por semelhança superficial.
- **tooling:** configurações compatíveis de tipos, lint e formatação, quando houver configuração suficiente para justificar o pacote.

A separação interna de adaptadores de dados em um pacote adicional poderá ocorrer quando for útil. Não criar pacotes vazios ou uma estrutura extensa antecipadamente.

## Fluxo de operação

```text
Tela → Action/Handler → Contrato validado → Autorização e regras → Persistência
```

No servidor, resolver identidade, organização, evento e permissões antes de consultar ou alterar dados. Regras críticas de consistência devem ser verificadas também no momento da gravação.

Compartilhar schemas não é suficiente: os dois apps devem usar as mesmas regras para modificar o mesmo domínio. Não duplicar implementações de autorização e invariantes em cada aplicação.

## Fronteiras

- Uma aplicação não importa código interno da outra.
- Pacotes compartilhados não dependem das aplicações.
- Contratos e UI não importam Firebase Admin nem segredos.
- Código de servidor usa uma barreira explícita, como `server-only`.
- Respostas entregam somente os campos necessários e autorizados.
- A existência do monorepo não cria uma sessão compartilhada automaticamente.

## Distribuição e operação

**Aceito:** o cliente recebe o produto com Dex e Admin disponíveis e compatíveis.

**Proposta:** manter aplicações Next.js separadas e planejar a publicação coordenada. A escolha de domínios, de projetos de hospedagem e de autenticação entre aplicações permanece em aberto.

Mesmo com publicação coordenada, uma aplicação pode atualizar antes da outra. Contratos e alterações de persistência devem suportar a janela de transição. Não assumir deploy atômico entre aplicações nem entre código e banco.

A identidade configurável não deve exigir um novo deployment por organização no modelo SaaS compartilhado. A estratégia física de isolamento da infraestrutura será escolhida antes de provisionar os ambientes.

## Escala e complexidade

Começar com serviços compartilhados executados no servidor das aplicações, se atenderem aos requisitos definidos. Não criar uma API independente, microserviços, filas ou serviços extras sem identificar sua finalidade, dono e necessidade operacional.

Definir desde o início testes de isolamento e separação de contexto; otimizações de cache e orquestração avançada de builds podem acompanhar necessidades observadas.
