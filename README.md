# Prosa

Produto de código aberto para comunidades e eventos de tecnologia: **Dex** para participantes e **Admin** para gestão, no mesmo monorepo. Um evento por instalação independente, com domínio, serviços, credenciais, equipe e dados próprios. Nova edição exige nova instalação; não há multi-evento, gestão central ou conta global.

**Estado:** implementação incremental iniciada em 30/11/2026. A fundação local de Dex/Admin está executável, com páginas iniciais, 404 e UI compartilhada; banco, Google, equipe e funcionalidades do evento ainda não foram implementados. Nenhuma infraestrutura externa foi provisionada ou publicada.

## Executar localmente

Use Node.js 24 e pnpm 12.15.0. Com nvm instalado: `nvm install` e `nvm use`. O repositório declara a versão do pnpm em `packageManager`; confira `pnpm --version` antes de instalar.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Dex: [localhost:3002](http://localhost:3002). Admin: [localhost:3001](http://localhost:3001). A Dex usa 3002 para evitar o conflito identificado com um serviço do Windows na porta 3000; no WSL, a porta precisa estar livre nos dois ambientes. `Ctrl+C` encerra os processos. Para abrir apenas um, use `pnpm dev:dex` ou `pnpm dev:admin`. Não precisa de `.env`, banco, Google ou credenciais para esta fundação.

```sh
pnpm check
pnpm build
```

`check` confere formatação, lint sem avisos e tipos; `build` compila cada app separadamente em modo de produção local, sem deploy. Depois do build, `pnpm --filter @prosa/dex start` e `pnpm --filter @prosa/admin start` iniciam os builds nas portas acima, um por terminal. Comandos de tipos/build geram arquivos `.next` e devem rodar sequencialmente, sem processos concorrentes sobre a mesma app.

## Entender a primeira etapa

```text
apps/dex/src/app/      rotas e layout do participante (porta 3002)
apps/admin/src/app/    rotas e layout da gestão (porta 3001)
packages/ui/src/      AppShell e estilos compartilhados
packages/tooling/     configuração comum de TypeScript e ESLint
```

Cada app tem seu `package.json` e build; pode ser publicada separadamente. O `package.json` da raiz coordena os comandos, e `pnpm-workspace.yaml` informa onde estão os projetos. `workspace:*` conecta os pacotes locais sem publicar em registro; o lockfile fixa a árvore de dependências para instalações reproduzíveis. `core`/`contracts` serão criados quando tiverem regras reais, sem pacotes vazios.

Fluxo de uma página: URL → App Router → `layout.tsx` → `page.tsx` → `AppShell`. O layout define idioma, metadados e CSS; a página define o conteúdo; o componente compartilhado cuida só da apresentação. Sem `use client`, essa estrutura permanece componente de servidor; interatividade será adicionada onde necessária. Nenhum componente visual lê banco ou concede permissões.

TypeScript verifica tipos antes da execução; ESLint procura problemas/padrões e impede imports diretos entre apps; Prettier formata sem alterar regra de negócio. Configurações comuns são reutilizadas por import/extends, enquanto portas, rotas e metadados pertencem a cada app. Tailwind gera as classes usadas inclusive no pacote UI via `@source`; Next transpila `@prosa/ui`. A Source Sans 3 é servida localmente com licença SIL OFL em `/licenses/source-sans-3.txt`, sem buscar fonte externa ao abrir/buildar.

Versões exatas estão nos manifests/lockfile. TypeScript 5.9.3 foi escolhido por compatibilidade com o analisador do ESLint. ESLint 9.39.5 resolve os pares dos plugins Next/React/acessibilidade, mas essa série já está marcada como descontinuada no registro: revisar a compatibilidade dos plugins e atualizar antes da produção. Não ocultar esse limite com override de peers.

**Verificado nesta etapa:** instalação e pares de dependência, lint, tipos, builds e respostas HTTP das duas apps (início, 404, estilos/fonte local, robots/ícone). Isso não é teste de login, banco, acessibilidade completa ou fluxo de evento. As páginas estão em preparação, com indexação bloqueada; o Admin não expõe operação ou dados administrativos. Próxima etapa: modelo/persistência sintética e autorização, antes de tornar qualquer gestão funcional.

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

A regra completa pertence à sua fonte; roadmap verifica e UX apresenta, sem recriar políticas. Alterações aceitas atualizam a fonte e os critérios afetados. Distinguir **decidido**, **proposto**, **implementado com evidência**, **validado com usuários** e **histórico**. Nenhuma evidência futura pode ser declarada concluída por existir documentação. Não há pendência de escolha da stack; configuração externa, testes das funcionalidades, avaliação e aceite do MVP continuam futuros.

## Licença

[MIT](LICENSE), preservando avisos de terceiros. O projeto adapta capacidades da Pokédex e do painel do DevFest por partes; não migra o site público, dados reais, marcas ou credenciais. Conferir procedência antes de extrair.
