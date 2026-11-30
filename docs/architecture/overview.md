# Arquitetura, stack e segurança

## Estrutura e fronteiras

Monorepo pnpm com `apps/dex` e `apps/admin` publicáveis separadamente. `packages/contracts` expõe entradas/saídas/validações públicas; `core` contém regras e persistência de servidor; `ui` compartilha primitivas/tokens; `tooling` existe apenas quando houver configuração realmente compartilhada. Não criar pacotes vazios, microserviços ou catálogo de adaptadores. Apps não importam internos entre si; contratos/UI não importam credenciais, drivers ou infraestrutura privilegiada.

Fluxo protegido: entrada validada → identidade → evento configurado → autorização do recurso → regra/transação → persistência. Leitura pública resolve evento/publicação/campos sem criar conta ou participação. Um ID/origem enviado pelo cliente não autoriza acesso. Instalação é singleton, não tenant; teste incompatível usa IDs inválidos ou bancos separados, sem exigir segundo evento utilizável.

A fundação local já contém apps e pacotes `ui`/`tooling`; `core` e `contracts` continuam planejados até seu primeiro uso real. Build/UI-base verificados não comprovam banco, autenticação ou isolamento de sessões.

## Stack aprovada

- Next.js App Router, React, TypeScript; runtime Node.js para banco, autenticação e Sharp, sem presumir Edge.
- Tailwind, shadcn/ui, tokens semânticos, Lucide; React Hook Form/Zod.
- PostgreSQL por Drizzle e **node-postgres (`pg`)**, migrações SQL via Drizzle Kit; SQL apenas pelo servidor. Pool de transação em runtime e conexão de migração separada conforme contratos. Postgres.js foi substituído por decisão explícita; sem Data API/híbrido para domínio.
- Better Auth com Google e sessões persistidas no banco; sem Supabase Auth, senha ou magic link. Identidade local comum, sessões/desafios isolados por app. Integração ainda precisa de prova real.
- Vitest, Playwright, ESLint, Prettier. Versões exatas/comandos da fundação estão nos manifests/lockfile e no README; testes de domínio e integração serão adicionados com regras reais.
- Source Sans 3 local como proposta visual inicial; Sharp para imagens estáticas. Conferir licenças de arquivos/componentes antes de incorporar.
- Demo: dois projetos Vercel, Supabase Free PostgreSQL + Storage escolhidos separadamente, teto inicial R$0 sem upgrade/excedente autorizado. Condições/configuração/evidências em operação; não prometer gratuidade ou escala.

## Identidade e conceitos

**Conta** autentica localmente pelo provedor; **participação** habilita interações; **vínculo de equipe** concede papel/escopo administrativo. Nenhum concede os outros por consequência. Perfil de networking pertence à participação; identificação mínima da equipe é separada. **Evento** representa uma edição com ID estável. **Empresa** representa um único estande/unidade de visita, não organização cliente; patrocinador de módulo futuro não é automaticamente o mesmo conceito. **Sala** é espaço físico; **trilha** é tema independente. Histórico contextual confirma operações, não cria auditoria genérica.

Cada instalação resolve um único evento e serviços próprios. URLs `app.<domínio>` e `admin.<domínio>` não significam cookie ou sessão compartilhados; domínio principal pode servir site externo. Nova edição exige instalação distinta; atualização dos dois apps exige compatibilidade de contratos/schema, não deploy atômico.

## Segurança verificável

- Autorizar cada consulta/mutação no servidor, inclusive papéis, participação/prazo, evento, módulo e referências; revalidar no commit. Ocultar controles, robots e CORS não substituem autorização.
- SQL parametrizado, permissões mínimas, constraints/transações, TLS e migração controlada. Não expor Data API de tabelas de domínio nem credenciais no bundle, logs, Git ou exemplos.
- Sessões, OAuth/callbacks, CSRF, origem/retorno permitido, cookie host-only e revogação seguem contratos. Manutenção de conta não exige adesão/novos aceites; primeiro login público nunca promove. Último Admin é protegido sob concorrência.
- Respostas públicas excluem campos internos; privadas usam `no-store` e autorização também de arquivos/caches. Não incluir contato privado oculto no payload. Logs/erros não revelam SQL, stack, token, formulário ou identidade; devolver código de suporte.
- Upload confere bytes/tipo/dimensões, processamento e recurso; SSRF é impedido na importação da foto Google. Scanner não abre/busca URLs arbitrárias. Protocolos institucionais permitidos, sem HTML/scripts de usuário.
- Headers/CSP compatíveis com Next.js, anti-embedding, `nosniff`, referência sem vazamento e câmera apenas no scanner. HTTPS real antes de HSTS, sem preload/subdomínios amplos por omissão. Regras exatas em contratos; funcionamento exige ensaio.
- Exclusão e revogação seguem matriz de escopo; snapshots substituídos não autorizam acesso público. Backup não pode restaurar privilégios, participação vencida ou QR substituído. Configuração antes de qualquer tarefa e releitura após escrita.
- Rate limits precisam funcionar entre instâncias e respeitar IP compartilhado, sem arquivo permanente de identidade. Limites/testes em operação. Sem analytics/rastreador opcional por consequência da hospedagem.

## Referências de componentes

As referências indicadas pelo responsável são opções para casos úteis, não dependências aprovadas em conjunto:

- [Spell UI](https://spell.sh/docs/introduction)
- [Magic UI](https://magicui.design/)
- [Aceternity UI](https://ui.aceternity.com/)
- [React Bits](https://www.reactbits.dev/)
- [Kokonut UI](https://kokonutui.com/)
- [Motion Primitives](https://motion-primitives.com/docs)
- [Fancy Components](https://www.fancycomponents.dev/docs/introduction)

Avaliar licença, teclado/leitor de tela, contraste, movimento reduzido, custo/bundle e compatibilidade com a UI base antes de incorporar. Motion Primitives é primeira referência para transições discretas; as demais servem a interações pontuais, sem antecipar gamificação ou estética decorativa. Não usar vários kits para resolver o mesmo componente.

Detalhamento obrigatório em [contratos técnicos](implementation-contracts.md); comportamento em acesso; critérios de liberação em operação.
