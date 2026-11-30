# Instruções de trabalho — Prosa

## Escopo e autorização

- Etapa vigente: **implementação incremental autorizada em 30/11/2026**. Explicar cada etapa para um profissional júnior: objetivo, responsabilidades, arquivos, fluxo, motivos e validação. Instalação de dependências e execução local fazem parte da etapa solicitada; serviços externos, dados reais, deploy, commit/push/PR continuam exigindo tarefa correspondente. Não copiar pastas temporárias de código de tentativas anteriores.
- Ler o [README](README.md), [produto](docs/product/scope.md), [roadmap](docs/roadmap.md) e [decisões](docs/decisions/0003-open-source-single-event-mvp.md). Dex/Admin no mesmo monorepo; um evento por instalação independente, sem evolução multi-evento ou site institucional.
- Stack e escopo aprovados não são perguntas abertas. Respeitar instruções explícitas posteriores do usuário. Agrupar apenas dúvidas reais, explicar impactos e não exigir confirmação de escolhas já aceitas.

## Fontes e manutenção

Regras: acesso e participação; técnica: contratos; estrutura/ferramentas: arquitetura; UI: UX; evidências/configuração: operação. O README é o único índice. Atualizar a seção responsável e seus aceites, sem duplicar políticas, manter apêndices de correção ou tratar a data mais recente como substituição automática de uma decisão.

Escrever em português brasileiro. Manter links válidos e separar especificação de execução, teste interno de avaliação externa, arquivo local de commit/push/publicação. Não inventar comandos: documentá-los quando existirem e forem verificados. Preservar IDs Q/R/B/F/U onde usados para rastreabilidade.

## Publicar uma branch

Pedido explícito para “publicar uma branch” autoriza preparar commits, fazer push e criar/atualizar PR conforme o fluxo abaixo; não significa deploy, merge ou publicação de release. Não executar esse fluxo apenas por registrar a regra ou concluir uma alteração local.

1. Conferir branch, alterações staged/unstaged, remoto e escopo solicitado. Se estiver na `main`, criar uma branch antes dos commits, preservando as alterações locais. Padrão: `<tipo>/<resumo-em-kebab-case>`, com tipos `feat`, `fix`, `docs`, `infra`, `refactor`, `test` ou `chore`; exemplo: `docs/consolidar-documentacao`. Se já estiver em uma branch de trabalho adequada, reutilizá-la; não criar outra por rotina. Usar nome livre e descritivo, sem sobrescrever branch existente.
2. Revisar o diff e executar as verificações pertinentes. Separar alterações em commits coesos por escopo/finalidade, incluindo partes de arquivo quando necessário. Inspecionar o índice existente e não incluir mudanças alheias ao pedido por estarem staged. Cada commit deve ser revisável; usar `<tipo>(<escopo>): <resumo>` ou `<tipo>: <resumo>`, com resumo objetivo. Não misturar correção, funcionalidade, infraestrutura e documentação independentes em um commit genérico.
3. Criar os commits e conferir seu conteúdo; fazer push da branch com upstream quando necessário. Não fazer push direto na `main`, force-push ou reescrever histórico por consequência desse pedido.
4. Consultar PRs abertos da mesma branch de origem e repositório. Se houver, atualizar o PR existente; se não houver, abrir um PR para `main`, salvo base diferente já definida pela tarefa. Não duplicar PR nem tratar PR fechado/mesclado como aberto.
5. Dar ao PR título e descrição que representem o estado final: problema/objetivo, alterações relevantes, validação realmente executada e limitações materiais. Reescrever a descrição quando o escopo mudar, preservando o conteúdo útil e a intenção do template do repositório. Não relatar tentativas abandonadas ou testes não realizados como resultados.
6. Classificar o PR pelo propósito predominante das alterações, sem usar apenas quantidade de linhas: funcionalidade → `feature`, documentação → `docs`, correção → `bug`, infraestrutura → `infra`; para outros casos, usar a classificação equivalente (`refactor`, `test`, `chore`). Consultar os labels existentes e usar o correspondente; se não existir equivalente, criar o label necessário à classificação solicitada. Ajustar labels de tipo anteriores que se tornaram incorretos, preservando labels de outros assuntos.
7. Atribuir o PR a **Heldson Luiz (`heldsonluiz`)**. Assignee não é solicitação de review. Conferir remoto, branch/base, commits publicados, PR aberto/atualizado, classificação e atribuição; devolver o link do PR e resumir validação/limitações.

Se autenticação, permissão, proteção do repositório ou falha de verificação impedir uma etapa, explicar precisamente o que foi concluído e o que falta. Não afirmar publicação concluída com push/PR/atribuição ausentes, nem contornar proteções para cumprir o fluxo.

## Proteções de trabalho

- Inspecionar branch/alterações e preservar trabalho fora do escopo; não alterar índice, fazer commit ou push sem instrução correspondente.
- Servidor valida identidade, único evento, permissões, referências e estado. Contratos/UI não importam segredos nem código privilegiado; apps não importam internos entre si. Não adotar Firebase, Supabase Auth ou Data API por consequência da escolha de Storage/banco.
- Antes de escrita operacional futura, exigir ambiente/destino explícito e conferir instalação, banco, evento e recurso; reler o resultado. Nunca deduzir produção pela configuração local.
- Não copiar credenciais, ambientes, IDs de serviços, marca, perfis, exports ou dados reais do legado. Usar fixtures sintéticas e serviços independentes; nenhuma migração operacional de dados está autorizada.
- Preservar MIT/avisos e conferir procedência por capacidade, conforme migração. O guia base continua agnóstico; tecnologias pertencem à arquitetura.
- Verificar formatação, tipos, lint, builds e testes pertinentes à etapa. Registrar o que foi executado e o que permanece futuro; não apresentar infraestrutura ativa ou conformidade jurídica integral sem evidência.
