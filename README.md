# Prosa

Plataforma SaaS para comunidades e eventos, formada pelo **Prosa Dex**, aplicativo do participante, e pelo **Prosa Admin**, painel de gestão. Organizações podem configurar sua identidade e operar eventos em uma base comum de produto.

**Estado atual:** inicialização do repositório e documentação. As aplicações, os pacotes compartilhados, os ambientes e os pipelines ainda não foram criados. Não há instalação de dependências nem comandos de execução disponíveis nesta etapa.

## O que foi definido

- Dex e Admin compõem o produto e são distribuídos juntos, com versões compatíveis.
- As duas aplicações ficam neste monorepo e compartilham contratos e regras de negócio.
- O produto será oferecido como serviço operado pela Prosa, com identidade configurável por organização e evento.
- Organizações e eventos precisam ter dados e permissões isolados.
- O usuário tem uma identidade própria, separada de sua participação em cada evento.
- A base tecnológica segue a Pokédex atual, conforme a [stack](docs/architecture/stack.md).
- Site público, construtor de sites e integrações com sites de clientes estão fora do escopo atual.

## Documentação

Comece pelo [índice de documentação](docs/README.md).

1. [Visão do produto](docs/product/vision.md)
2. [Escopo e funcionalidades](docs/product/scope.md)
3. [Arquitetura](docs/architecture/overview.md)
4. [Stack e ferramentas](docs/architecture/stack.md)
5. [Modelo de domínio](docs/architecture/domain.md)
6. [Segurança e ambientes](docs/architecture/security.md)
7. [Decisão inicial](docs/decisions/0001-product-and-repository.md)
8. [Questões em aberto](docs/decisions/open-questions.md)
9. [Roadmap](docs/roadmap.md)
10. [Guia base para novos projetos](docs/project-base.md)

As instruções de trabalho estão em [AGENTS.md](AGENTS.md).

## Estrutura planejada

```text
prosa/
├── apps/
│   ├── dex/           # Participação, descoberta e interação
│   └── admin/         # Gestão de organizações e eventos
├── packages/
│   ├── contracts/     # Validação e contratos compartilhados
│   ├── core/          # Regras, permissões e acesso a dados
│   ├── ui/            # Primitivas e tokens de interface
│   └── tooling/       # Configurações de desenvolvimento
└── docs/
```

`apps/` e `packages/` são uma proposta de organização para a implementação; ainda não existem. Criar somente os diretórios e pacotes necessários a cada entrega.

## Origem e limites

O produto aproveita conhecimentos e funcionalidades da Pokédex e do painel do DevFest Triângulo. A extração deve generalizar regras e preservar testes úteis, sem transportar marca, dados pessoais, credenciais, configurações de produção ou dependência operacional dos projetos de origem.

Este repositório não executa migrações nem altera os sistemas existentes. Não há licença de distribuição definida nesta etapa; isso deve ser decidido antes de reutilizar código sujeito a condições de licenciamento ou distribuir o produto.
