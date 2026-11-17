# Segurança, privacidade e ambientes

## Isolamento entre organizações

O Prosa precisa limitar cada operação ao contexto autorizado. Estar autenticado não autoriza acesso a qualquer organização.

Conferir contexto em consultas, gravações, referências entre documentos, arquivos, cache, notificações, exportações e tarefas em segundo plano. Chaves de cache e assinaturas em tempo real precisam respeitar esse isolamento.

Telas e APIs devem aplicar a mesma política de acesso. Testar tentativas diretas com IDs de outra organização, inclusive quando o usuário já tiver permissão administrativa em uma delas.

## Firebase e camadas privilegiadas

O acesso administrativo ao Firestore não deve depender das regras do SDK de cliente como única proteção. Serviços com credenciais privilegiadas precisam aplicar autorização e escopo explicitamente.

A estratégia de acesso do navegador ao Firestore ainda será definida. Se houver acesso direto ou listeners, as regras e testes devem cobrir as mesmas fronteiras de organização, evento e recurso.

Uploads e arquivos exigem políticas próprias de leitura, escrita, tamanho, conteúdo e retenção. Conhecer uma URL de arquivo não deve ser considerado suficiente para autorizar conteúdo privado.

## Autenticação e autorização

- Definir a identidade canônica, a vinculação com os provedores e o ciclo de vida da sessão.
- Especificar entrada e saída de Dex e Admin, cookies, origens, callbacks e proteção de mutações antes de implementar login entre aplicações.
- Nunca usar apenas um papel global `admin` para representar todos os clientes.
- Não criar inscrição automática como participante quando alguém recebe somente acesso de gestão.
- Revogar acesso efetivamente na camada que autoriza a operação, sem depender de esconder a interface ou de caches antigos.
- Separar os poderes da equipe Prosa dos poderes das organizações e limitar operações de suporte a escopo explícito.

## Ambientes

Ainda não existem destinos operacionais definidos para o Prosa. A implementação precisará de configuração explícita para desenvolvimento/teste, validação e produção conforme a infraestrutura escolhida.

- Documentar fontes de configuração, precedência e valores exigidos.
- Usar uma convenção consistente entre os dois apps.
- Não tratar ausência de configuração como autorização para escrever em produção.
- Conferir ambiente, projeto, organização, evento e destino resolvido antes de operações administrativas; reler o resultado depois.
- Não usar credenciais, dados ou configurações dos projetos de origem.
- Manter exemplos sem segredos; configurações públicas não substituem permissões.

## Dados e privacidade

Definir finalidade e visibilidade de cada campo; usar o mínimo necessário e tratar escolhas opcionais separadamente. O produto deverá oferecer privacidade, termos, contato e controles compatíveis com seu funcionamento real.

Não transportar arquivos de credenciamento, perfis, exports ou relatórios reais para fixtures. Dados sintéticos devem permitir testar duas organizações e vários eventos sem usar informações pessoais.

Importações e relatórios futuros precisam declarar retenção, cobertura, limites, destino de downloads e permissões. Recursos de contato comercial devem consultar autorização vigente e informar os limites da revogação.

## Validação de segurança para a primeira fatia

- Usuário sem sessão não realiza operações protegidas.
- Participante não opera o Admin por acesso direto.
- Gestor da organização A não lê nem altera recursos da organização B.
- Recurso do evento A não pode ser vinculado indevidamente ao evento B.
- Revogação de vínculo impede novas operações.
- Entradas não podem definir privilégios, proprietário, escopo ou saldos arbitrariamente.
- Erros não revelam credenciais, detalhes internos ou existência de registros privados de outra organização.
- Repetir uma operação crítica não duplica seus efeitos.
