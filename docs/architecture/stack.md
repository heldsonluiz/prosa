# Stack e ferramentas

## Escolha do produto

O Prosa usará a base tecnológica da Pokédex, agora aplicada também ao novo Admin. O guia geral permanece [agnóstico](../project-base.md); este documento registra escolhas específicas deste repositório.

| Área                    | Base escolhida                                                                |
| ----------------------- | ----------------------------------------------------------------------------- |
| Aplicações web          | Next.js com App Router, React e TypeScript                                    |
| Estilos                 | Tailwind CSS e tokens semânticos                                              |
| Primitivas de interface | shadcn/ui, respeitando a implementação e acessibilidade selecionadas          |
| Ícones                  | Lucide                                                                        |
| Formulários e contratos | React Hook Form e Zod                                                         |
| Persistência            | Firebase/Firestore, com acesso privilegiado pelo servidor                     |
| Autenticação            | Auth.js como base da Pokédex; integração final entre aplicações a especificar |
| Testes de domínio       | Vitest                                                                        |
| Qualidade               | ESLint e Prettier                                                             |

A compatibilidade entre identidade de sessão, SDKs de cliente, regras de acesso e Firebase Authentication precisa ser desenhada antes de integrar os serviços. Usar as mesmas famílias tecnológicas não significa copiar duas estratégias de identidade incompatíveis.

## Ferramentas propostas para o monorepo

- pnpm workspaces para dependências locais e instalação reproduzível.
- Verificações coordenadas de contratos, núcleo e aplicações.
- Testes de navegador para os fluxos integrados e isolamento; ferramenta e configuração a definir.
- Hooks e convenção de commits quando o fluxo de desenvolvimento for configurado.
- Orquestração adicional, como cache de tarefas, somente quando necessária.

Essas ferramentas ainda não estão instaladas. Não há `package.json`, lockfile ou workspace inicial neste repositório.

## Versões e dependências

Selecionar e fixar versões compatíveis no início da implementação; não usar atualizações indiscriminadas nem supor que as versões do projeto de origem serão copiadas sem revisão. A base atual utiliza Auth.js em versão de pré-lançamento, o que exige avaliar compatibilidade e risco antes de fixar a dependência do Prosa.

Cada aplicação recebe apenas as dependências de que precisa. Scanner, gráficos de relatórios e outras funcionalidades especializadas não devem aumentar desnecessariamente o código entregue aos demais fluxos.

## Hospedagem e ambientes

Não há provedor de hospedagem, domínio, conta de serviço ou projeto Firebase do Prosa provisionado por este trabalho. Essas configurações pertencem ao Prosa e não devem reutilizar os destinos dos projetos de origem.
