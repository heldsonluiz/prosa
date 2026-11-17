# Instruções de trabalho — Prosa

## Contexto

Leia o [README](README.md), a [documentação](docs/README.md), o [roadmap](docs/roadmap.md) e a [decisão inicial](docs/decisions/0001-product-and-repository.md) antes de implementar. O repositório está na fase de documentação; não presuma que aplicações, dependências ou infraestrutura já estejam disponíveis.

O produto atual contém apenas Prosa Dex e Prosa Admin. Não adicionar site público, construtor de sites, cobrança automática ou infraestrutura dedicada por cliente como efeito colateral de outra tarefa.

## Decisões e documentos

- Distinguir decisão aceita, proposta técnica e questão em aberto. Não converter uma proposta em requisito sem registrar a decisão correspondente.
- O [guia base](docs/project-base.md) é agnóstico e define critérios gerais. A [stack](docs/architecture/stack.md) registra as escolhas específicas do Prosa.
- Escrever documentação e textos de interface em português brasileiro; usar identificadores de código e mensagens de commit consistentes com as convenções adotadas.
- Manter links relativos válidos e atualizar o índice quando novos documentos forem adicionados.
- Não registrar funcionalidades como implementadas antes de existirem e serem verificadas.

## Arquitetura e segurança

- Dex e Admin são aplicações distintas do mesmo produto. Compartilhar contratos e regras, sem importar uma aplicação dentro da outra.
- Manter código de infraestrutura privilegiada exclusivamente no servidor; pacotes de interface e contratos públicos não devem importar segredos ou módulos administrativos de persistência.
- Autenticação não substitui autorização. Resolver organização e evento a partir de contexto validado e verificar pertencimento e permissões em cada operação.
- Nunca confiar em um identificador de organização recebido do cliente sem verificar autorização.
- Não presumir que monorepo implique sessões compartilhadas, atualizações simultâneas ou isolamento automático de dados.
- Não criar um fork do produto para cada cliente; personalização deve usar parâmetros e recursos permitidos pelo produto.

## Dados, ambientes e origem do código

- Não copiar arquivos de ambiente, credenciais, IDs de serviços, dados reais ou exports dos projetos de origem.
- Não apontar o Prosa para projetos de banco, autenticação ou armazenamento do DevFest ou de outros produtos existentes.
- Ainda não há ambiente de produção, projeto Firebase ou domínio do Prosa definido. Não inventar destinos para operações.
- Antes de qualquer escrita operacional, exigir ambiente e destino explícitos e verificar organização, evento e recurso resolvido. Após gravar, reler no mesmo escopo e conferir o resultado.
- Não migrar nem apagar dados de sistemas existentes sem uma tarefa específica autorizando essa operação.
- Usar exemplos e fixtures sintéticos. Não incluir dados pessoais, segredos, dumps ou exports em commits, logs ou documentação.

## Fluxo de trabalho

- Inspecionar branch, alterações e instruções existentes antes de editar; preservar trabalho fora do escopo.
- Fazer entregas pequenas e revisáveis; atualizar documentação quando mudar regras, contratos ou permissões.
- Executar verificações proporcionais à mudança. Nesta fase documental, conferir formatação, links internos e consistência; não há testes de aplicação configurados.
- Não inventar comandos de instalação, teste ou publicação. Documentá-los quando forem efetivamente criados e validados.
- Registrar limitações e falhas de validação com precisão. Diferenciar resultado local, commit, push e publicação.
