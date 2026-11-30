# Prosa

Produto de código aberto para comunidades e eventos de tecnologia: **Dex** para participantes e **Admin** para gestão, no mesmo monorepo. Um evento por instalação independente, com domínio, serviços, credenciais, equipe e dados próprios. Nova edição exige nova instalação; não há multi-evento, gestão central ou conta global.

**Estado:** somente documentação. Não há aplicações, dependências, serviços, testes ou comandos de instalação disponíveis. A redução documental de 30/11/2026 preserva decisões e casos aprovados; não autoriza implementação ou publicação.

## Ler conforme a tarefa

| Assunto                                     | Fonte responsável                                                                                   |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Objetivo, público e limites                 | [Produto](docs/product/scope.md)                                                                    |
| Regras de entrada, equipe e interações      | [Acesso e participação](docs/product/access-and-participation.md)                                   |
| Estrutura, stack e fronteiras de segurança  | [Arquitetura](docs/architecture/overview.md)                                                        |
| Persistência, concorrência e limpeza        | [Contratos técnicos](docs/architecture/implementation-contracts.md)                                 |
| Telas, acessibilidade e avaliação           | [UX](docs/ux/mvp-wireframes.md)                                                                     |
| Ordem de entrega e aceites                  | [Roadmap e backlog](docs/roadmap.md)                                                                |
| Instalação, demo e evidências de publicação | [Operação](docs/operations/readiness.md)                                                            |
| Textos da futura aplicação                  | [Privacidade](docs/operations/privacy-demo-draft.md), [termos](docs/operations/terms-demo-draft.md) |
| Legado, achados, origem e licenças          | [Migração](docs/migration/legacy-map.md)                                                            |
| Decisões e motivos                          | [Registro de decisões](docs/decisions/0003-open-source-single-event-mvp.md)                         |

[AGENTS.md](AGENTS.md) contém instruções de trabalho. O [guia base](docs/project-base.md) é referência opcional, agnóstica e reutilizável; não acrescenta funcionalidades ao Prosa.

A regra completa pertence à sua fonte; roadmap verifica e UX apresenta, sem recriar políticas. Alterações aceitas atualizam a fonte e os critérios afetados. Distinguir **decidido**, **proposto**, **implementado com evidência**, **validado com usuários** e **histórico**. Nenhuma evidência futura pode ser declarada concluída por existir documentação. Não há pendência de escolha da stack; configuração real, testes, avaliação e aceite continuam futuros.

## Licença

[MIT](LICENSE), preservando avisos de terceiros. O projeto adapta capacidades da Pokédex e do painel do DevFest por partes; não migra o site público, dados reais, marcas ou credenciais. Conferir procedência antes de extrair.
