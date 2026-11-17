# Documentação do Prosa

A documentação descreve a intenção do produto e as decisões de arquitetura. Ela não representa uma implementação já entregue.

## Ordem de leitura

| Documento                                                   | Objetivo                                                       |
| ----------------------------------------------------------- | -------------------------------------------------------------- |
| [Visão](product/vision.md)                                  | Público, proposta de valor e modelo de serviço                 |
| [Escopo](product/scope.md)                                  | Responsabilidade de Dex e Admin e limites da primeira entrega  |
| [Arquitetura](architecture/overview.md)                     | Aplicações, pacotes, dependências e operação conjunta          |
| [Stack](architecture/stack.md)                              | Tecnologias específicas escolhidas para o Prosa                |
| [Domínio](architecture/domain.md)                           | Organizações, usuários, eventos e participação                 |
| [Segurança e ambientes](architecture/security.md)           | Isolamento, autorização, dados e configuração                  |
| [Decisão inicial](decisions/0001-product-and-repository.md) | Decisões aceitas e suas consequências                          |
| [Questões em aberto](decisions/open-questions.md)           | O que ainda precisa ser decidido                               |
| [Roadmap](roadmap.md)                                       | Sequência proposta de entregas verificáveis                    |
| [Guia base](project-base.md)                                | Critérios agnósticos de qualidade, acabamento e direção visual |

## Estado das definições

- **Aceito:** decidido nesta fase de planejamento; alterações exigem atualizar o registro da decisão.
- **Proposto:** desenho de referência, sujeito à validação antes da implementação correspondente.
- **Em aberto:** não deve ser assumido implicitamente pelo código.
- **Implementado:** exige código, validação e evidência; nenhum módulo de produto possui esse estado atualmente.

O [registro inicial](decisions/0001-product-and-repository.md) concentra as decisões aceitas. Nomes de entidades, campos, papéis e organização física dos dados apresentados como proposta não são contratos finais.
