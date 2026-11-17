# Base para novos projetos

Este guia é independente de linguagem, framework, banco de dados, provedor de infraestrutura e ferramentas de desenvolvimento. Ele define resultados esperados e critérios de qualidade; a implementação é escolhida para cada produto. Regras de páginas, navegador, SEO e protocolos web aplicam-se somente quando o projeto oferece uma interface web.

As regras abaixo consolidam práticas presentes nos projetos, aprendizados de suas correções e preferências explícitas de interface definidas pelo responsável pelos projetos. Não significam que todos os arquivos dos projetos de origem já atendam integralmente a elas. As recomendações de prevenção são identificadas no texto.

## 1. Definir o projeto antes de escolher a implementação

- Registrar o objetivo, o público, os fluxos principais, o que está fora do escopo e os critérios de aceite.
- Definir quais páginas são públicas, quais exigem autenticação e quais exigem permissões específicas.
- Identificar dados pessoais, integrações externas, operações críticas e necessidades de persistência.
- Escolher a solução mais simples que atenda ao produto. Uma página de apresentação não precisa da arquitetura inteira de uma aplicação transacional.
- Explicitar decisões duradouras na documentação. Não depender de conversas anteriores para entender o projeto.

## 2. Manter instruções e configuração confiáveis

- Manter documentação de entrada com preparação do ambiente, execução, validação e publicação. O formato e o nome do arquivo seguem as convenções do projeto.
- Registrar instruções locais de trabalho: comandos, convenções, limites e cuidados com operações. Quando houver agentes de desenvolvimento, fornecer essas instruções no mecanismo suportado por eles.
- Documentar as configurações necessárias e fornecer exemplos sem valores reais ou segredos, no formato adequado ao ambiente escolhido.
- Definir um processo consistente de dependências e versões quando aplicável. Preservar o mecanismo de resolução e os arquivos de controle adotados para permitir instalações reproduzíveis.
- Consultar os arquivos de configuração e o código quando houver divergência com a documentação; corrigir a divergência, sem perpetuar informação desatualizada.
- Não copiar versões de dependências, nomes de projetos, domínios, IDs de serviços ou credenciais dos projetos de referência para o projeto novo.

## 3. Separar responsabilidades sem criar camadas vazias

Fluxo conceitual de referência para funcionalidades com persistência. As responsabilidades podem compartilhar um módulo quando a complexidade não justificar separá-las:

```text
Interface → Entrada da operação → Regras de negócio → Acesso a dados → Persistência
```

| Responsabilidade                               | Onde deve ficar              |
| ---------------------------------------------- | ---------------------------- |
| Composição de telas e navegação                | Camada de apresentação       |
| Apresentação e interação                       | Componentes                  |
| Validação e formato de dados                   | Contratos de entrada e saída |
| Regras de negócio e decisões de permissão      | Serviços do domínio          |
| Consultas e gravações                          | Repositórios ou adaptadores  |
| Clientes de serviços e infraestrutura          | Integrações compartilhadas   |
| Transformações independentes de infraestrutura | Funções puras                |

- Organizar funcionalidades por domínio quando elas crescerem.
- Criar arquivos e diretórios conforme a necessidade; não reproduzir uma estrutura inteira por obrigação.
- Evitar regras de negócio em páginas e componentes visuais.
- Manter operações privilegiadas e segredos em uma camada confiável, fora do controle do usuário final. Em aplicações web com backend, essa responsabilidade pertence ao servidor ou serviço autorizado.
- Definir fronteiras entre apresentação, processamento e acesso a recursos conforme as capacidades da plataforma. Não escolher um modelo de renderização nem exigir backend sem necessidade do produto.
- Adotar referências a módulos e uma direção de dependências consistentes, evitando ciclos e acoplamento desnecessário.

## 4. Tratar contratos como parte da funcionalidade

- Adotar verificações estáticas ou de execução compatíveis com a linguagem escolhida. Tratar dados externos como não confiáveis até que seu formato e suas regras tenham sido verificados.
- Definir contratos verificáveis para formulários, interfaces de integração e dados persistidos que precisem de validação, usando os recursos adequados à implementação.
- Manter uma fonte de verdade para os contratos e evitar divergências entre definições, validações e representações de dados. Automatizar sua sincronização quando viável.
- Separar dados aceitos na criação, na edição, na persistência e na resposta pública.
- Não confiar em valores enviados pelo usuário para campos controlados pelo sistema, como permissões, proprietário, saldo ou datas de auditoria.
- Documentar nulabilidade, limites, enumerações, valores padrão e normalização.
- Distinguir ausência de informação, valor inválido, lista vazia e zero real.
- Preservar compatibilidade com documentos existentes ou planejar uma migração explícita.
- Quando vários projetos usam os mesmos dados, definir a fonte do contrato e testar a compatibilidade entre produtores e consumidores. Não adicionar campos que quebrem consumidores com schemas estritos.

## 5. Autenticar e autorizar na camada confiável

- Diferenciar identidade autenticada de permissão para executar uma operação.
- Verificar identidade ou sessão, permissões, propriedade do registro e escopo na camada responsável por autorizar a operação. Em sistemas com backend, não delegar essa decisão apenas à interface do usuário.
- Ocultar um botão não substitui a proteção da operação correspondente, inclusive quando acionada diretamente por outra interface ou integração.
- Tratar cada mutação como uma entrada independente: validar novamente, mesmo quando o formulário já validou.
- Rejeitar operações com referências inexistentes, escopo incorreto ou permissões insuficientes.
- Não usar `noindex`, URLs difíceis de descobrir ou IDs longos como controle de acesso.
- Em integrações com múltiplos provedores de identidade, documentar como usuários são associados e rejeitar correspondências ambíguas.
- Retornar erros estáveis e mensagens compreensíveis, sem expor tokens, detalhes internos ou dados pessoais desnecessários.

## 6. Tornar explícito o ambiente de qualquer operação

- Separar desenvolvimento, teste e produção por configuração e, quando possível, por infraestrutura.
- Centralizar e validar configurações; separar valores públicos dos segredos usados nos ambientes confiáveis.
- Nunca deduzir produção apenas pelo nome de um recurso, pela versão do código ou pela configuração carregada automaticamente.
- Antes de uma escrita operacional, conferir ambiente solicitado, projeto/conta, escopo e destino resolvido da gravação.
- Definir e documentar a precedência entre fontes de configuração. Evitar que ajustes locais sobrescrevam silenciosamente o destino solicitado.
- Recomendação para projetos novos: exigir ambiente explícito nas operações administrativas e interromper a execução quando houver configuração ausente ou incompatível.
- Centralizar a resolução dos destinos de armazenamento; não repetir manualmente nomes ou prefixos que determinem ambiente e escopo.
- Após uma operação administrativa, reler os dados no mesmo ambiente e conferir o resultado e as quantidades esperadas.
- Não copiar, mover, apagar ou migrar dados entre ambientes como efeito colateral de outra tarefa.

## 7. Proteger consistência e histórico

- Usar mecanismos de consistência adequados quando uma operação depender de leituras e escritas relacionadas. Transações são uma opção quando suportadas; outras estratégias precisam preservar os mesmos requisitos de integridade.
- Conferir permissões mutáveis, limites e estado de disponibilidade de forma consistente com as alterações críticas, evitando condições de corrida entre a verificação e a gravação.
- Projetar operações repetíveis para não duplicar efeitos: tentativas de rede, leituras de QR Code, entregas de notificações e confirmações administrativas.
- Desabilitar envio duplicado na interface e garantir a proteção correspondente na camada que executa a operação.
- Registrar autor e momento de operações relevantes, sem gravar dados sensíveis desnecessários.
- Preservar histórico ao desativar catálogos ou encerrar atividades; não apagar registros históricos para simplificar a interface.
- Diferenciar estado atual de eventos históricos. Um registro arquivado pode continuar válido para relatórios antigos.
- Exigir confirmação proporcional ao impacto, com identificação clara do alvo de ações destrutivas ou irreversíveis.

## 8. Definir o cache conforme a sensibilidade dos dados

- Definir validade e invalidação dos dados em cache.
- Incluir usuário, organização, evento e filtros nas chaves quando necessários ao isolamento.
- Não colocar resultados privados em caches compartilhados sem isolamento adequado.
- Revalidar ou invalidar as consultas afetadas após uma mutação.
- Consultar a autorização vigente para operações sensíveis, como exportar contatos, sem depender apenas de um snapshot antigo do painel.
- Permitir cancelamento de requisições e impedir que respostas antigas sobrescrevam o estado de uma navegação mais recente.
- Não confundir cache da aplicação, cache HTTP e estado temporário da tela; documentar o papel de cada um.

## 9. Projetar dados pessoais, importações e relatórios com finalidade clara

- Coletar apenas os campos necessários e indicar quais respostas são opcionais.
- Separar participação no produto de autorização para contato comercial.
- Explicar o que é compartilhado, com quem e como revogar; não prometer recolher automaticamente arquivos já exportados.
- Limitar formato, tamanho e quantidade de registros nos uploads.
- Quando uma análise for temporária, processar em memória e não persistir o arquivo, seus registros ou o resultado em caches e armazenamentos duráveis sem uma decisão explícita.
- Não versionar arquivos reais de participantes, exportações, credenciais ou anexos usados em análises. Manter esses arquivos fora do controle de versão.
- Normalizar identificadores de forma conservadora e rejeitar conciliações ambíguas.
- Preservar valores originais e separar chaves de agrupamento dos rótulos de exibição.
- Não inferir categorias ou respostas desconhecidas sem base definida.
- Explicitar origem, cobertura, período e denominador dos relatórios. Pessoas únicas, registros, visitas e menções são medidas diferentes.
- Ordenar valores pelo tipo correto antes de paginar; não ordenar números e datas como texto de exibição.
- Manter filtros e metodologia consistentes entre tela e exportações.
- Definir o público e os campos permitidos de cada exportação. Um arquivo operacional completo e uma lista de contatos autorizados têm finalidades e permissões distintas.

## 10. Entregar uma interface utilizável desde o primeiro fluxo

- Desenvolver a partir do celular e adaptar progressivamente o layout.
- Usar tokens de cor, tipografia, espaçamento e estados; não copiar automaticamente a identidade visual do projeto anterior.
- Reutilizar componentes antes de criar primitivas novas.
- Tratar carregamento, sucesso, vazio, indisponibilidade, acesso negado e erro recuperável.
- Exibir erros próximos dos campos e preservar valores digitados após falhas recuperáveis.
- Dar feedback de ações como salvar, copiar, excluir, importar e exportar.
- Preservar filtros, paginação e posição de navegação quando isso ajudar a retomar a tarefa.
- Manter a ação principal clara e coerente com o estado atual do produto. Não oferecer inscrição em uma edição encerrada como ação padrão.
- Quando houver CTA ou navegação fixos, reservar espaço no conteúdo, respeitar safe areas e conferir sobreposição com banners, teclado e outros controles.
- Usar página de obrigado somente quando houver um fluxo que precise dela; um destino de sucesso bem definido também pode atender ao caso.

## 11. Incorporar acessibilidade e revisão mobile

- Usar HTML semântico, hierarquia de títulos e idioma correto no documento.
- Dar nome acessível a controles e associar rótulos e erros aos campos.
- Informar `alt` descritivo em imagens informativas e `alt=""` nas decorativas.
- Ocultar ícones decorativos das tecnologias assistivas; botões só com ícone precisam de rótulo.
- Garantir foco visível, navegação por teclado e contraste adequado.
- Em modais e menus que bloqueiam o restante da página, controlar foco, permitir fechamento com Escape e devolver foco ao acionador.
- Usar alvos de toque confortáveis; adotar 44 px como referência para ações principais no celular.
- Respeitar `prefers-reduced-motion` e não depender de animação ou cor para comunicar estado.
- Validar 320, 390, 768 e 1440 px como conjunto inicial de larguras; incluir texto ampliado e conteúdo longo.
- Conferir rolagem, imagens, menus, diálogos e controles fixos no navegador, não apenas no código.
- Registrar quais fluxos foram testados. A revisão de páginas públicas não comprova o funcionamento das telas autenticadas.

## 12. Preparar as páginas públicas para publicação

- Definir título e descrição adequados por página; usar títulos contextuais em páginas de detalhes quando fizer sentido.
- Configurar URL canônica coerente, sem herdar a URL da página inicial para todas as rotas.
- Configurar Open Graph e cartão social com imagem local ou controlada, URL absoluta e texto alternativo. Usar 1200 × 630 como referência para a imagem social.
- Fornecer favicon e ícones necessários aos dispositivos suportados; manifest/PWA é uma escolha do produto.
- Disponibilizar `robots.txt` e sitemap apenas com páginas públicas indexáveis.
- Manter dados pessoais, APIs e áreas administrativas fora do sitemap; aplicar `noindex` onde apropriado.
- Entregar 404 personalizada e testar uma URL inexistente tanto sem sessão quanto com sessão, quando possível.
- Conferir que layouts autenticados ou rotas de captura não desviam URLs inexistentes para login indevidamente. Validar também o status HTTP.
- Exibir contato real e acessível, com links funcionais.
- Disponibilizar privacidade e termos proporcionais ao funcionamento real do produto, sem copiar promessas de outro serviço.
- Definir consentimento por finalidade quando necessário. Bloquear o carregamento de conteúdos opcionais antes da autorização e permitir rever a escolha.
- Não apresentar um controle de vídeos e mapas como se ele também controlasse Analytics. Documentar o alcance de cada preferência.
- Decidir explicitamente se haverá medição de acessos; não instalar trackers por padrão.
- Usar domínio e HTTPS adequados à implantação.

## 13. Validar sem esconder limites

- Executar as verificações aplicáveis à implementação: análise estática, tipos quando disponíveis, formatação, testes e geração dos artefatos de entrega. Usar os comandos definidos pelo projeto.
- Priorizar testes de regras de negócio, autorização, contratos, concorrência, idempotência e casos de falha.
- Usar fixtures sintéticas; não depender de dados reais de produção para testes automatizados.
- Testar o comportamento observável, evitando testes que apenas reproduzam a implementação.
- Dimensionar os testes ao risco. Uma alteração simples de texto não exige a mesma cobertura de uma operação financeira ou de permissão.
- Rever a interface no navegador e guardar evidências quando ajudarem a revisão.
- Se um teste falhar, identificar se a falha foi introduzida pela mudança, já existia ou depende do ambiente. Informar o resultado real; não declarar a suíte aprovada com falhas pendentes.
- Recomendação preventiva: definir limites em constantes compartilhadas para evitar divergências entre validação, interface, relatórios e testes, como limites diferentes de caracteres.

## 14. Manter um fluxo de entrega rastreável

- Inspecionar a branch e as alterações existentes antes de editar; preservar trabalho alheio ou fora do escopo.
- Quando o fluxo de versionamento usar branches, dar a elas nomes claros que identifiquem o objetivo da alteração.
- Registrar alterações em unidades coesas e usar mensagens que expliquem seu propósito, seguindo a convenção adotada no projeto.
- Não incluir dados reais, segredos, arquivos temporários ou mudanças sem relação com a entrega.
- Ao guardar trabalho temporariamente, identificar o conteúdo, incluir arquivos novos quando necessário e conferir a restauração. Usar o mecanismo disponível no controle de versão; não enviar exports locais junto com o código.
- Em solicitações de revisão, explicar problema, comportamento resultante, validações e limitações.
- Atualizar documentação quando mudar contratos, persistência, permissões, ambiente ou comportamento relevante.
- Distinguir trabalho local, registro da versão, envio ao repositório compartilhado, integração e publicação: são estados diferentes.
- Publicar no destino autorizado e acompanhar o resultado do deployment.
- Depois de publicar, conferir no domínio correto os principais fluxos e artefatos. O envio ao repositório não comprova a publicação.

## 15. Checklist verificável antes de entregar

Registrar para cada item **OK**, **Pendente** ou **Não se aplica**, com motivo e evidência. Marcar uma tarefa como concluída exige verificar o comportamento; a existência de um arquivo ou botão não basta. Itens condicionais não justificam instalar serviços ou criar telas sem necessidade. Requisitos específicos de aplicações web, banco de dados, autenticação ou outras capacidades devem ser marcados como não aplicáveis quando essas capacidades não existirem no produto.

### Páginas, navegação e descoberta

- [ ] 404 personalizada com caminho de retorno funcional e status HTTP apropriado, inclusive sem autenticação.
- [ ] CTA claro no topo ou na primeira área visível, coerente com a ação principal e com o estado atual do produto.
- [ ] Meta title específico nas páginas e títulos contextuais nos detalhes.
- [ ] Meta description adequada por página pública; revisar também os metadados das telas privadas, mantendo sua indexação desabilitada quando apropriado.
- [ ] Imagem Open Graph e tags sociais com URLs absolutas, proporção adequada e prévia conferida nos serviços de compartilhamento relevantes.
- [ ] Conjunto de favicons configurado, incluindo fallback e ícone Apple quando suportado; nenhum link de ícone aponta para endereço vazio ou inexistente.
- [ ] `robots.txt` acessível e coerente com os caminhos públicos e privados.
- [ ] `sitemap.xml` acessível, sem links quebrados, redirecionamentos desnecessários ou páginas privadas.
- [ ] Toda imagem possui atributo `alt`; imagens decorativas usam valor vazio e imagens informativas têm descrição útil.
- [ ] Versão mobile ajustada, sem overflow horizontal acidental, cortes de conteúdo ou controles inacessíveis.
- [ ] CTA fixo no celular, **quando útil ao fluxo**, sem duplicar ações sobrepostas ou cobrir conteúdo, teclado e avisos.
- [ ] Estados de carregamento para operações assíncronas perceptíveis; não criar espera artificial apenas para mostrar uma tela de loading.
- [ ] Erros de formulário claros, associados ao campo ou à operação, e erros de servidor tratados.
- [ ] Página de obrigado ou outro destino de sucesso, **quando houver envio, inscrição, compra ou conversão que precise dessa confirmação**.
- [ ] Política de privacidade acessível e compatível com a coleta e o uso reais dos dados.
- [ ] Termos de uso e serviço adequados às funcionalidades e responsabilidades do produto.
- [ ] Banner ou controle de cookies/serviços opcionais **quando aplicável**, com aceite, recusa e revisão da escolha; conferir o que efetivamente carrega em cada opção.
- [ ] Medição de acessos **somente se aprovada no escopo**, com destino correto, finalidade definida, ausência de duplicidade e consentimento quando aplicável. Ausência de medição pode ser uma decisão válida.
- [ ] E-mail de contato real, visível, revisado e com link `mailto:` funcional.
- [ ] Domínio próprio e HTTPS na publicação de produção, conforme o escopo; conferir certificado e ausência de conteúdo misto.

### Acessibilidade, segurança e privacidade

- [ ] Contraste de textos e controles medido, incluindo estados de foco, erro, seleção e desabilitado conforme os critérios aplicáveis. Usar WCAG 2.2 AA como referência: texto comum de pelo menos 4,5:1 e texto grande de pelo menos 3:1, observadas as definições e exceções da especificação.
- [ ] Fluxos principais operáveis por teclado, com foco visível, ordem lógica e sem armadilhas de foco indevidas.
- [ ] Labels, nomes acessíveis, idioma, títulos, mensagens de estado e comportamento de menus/modais verificados.
- [ ] Revisão de privacidade e LGPD feita conforme o contexto: finalidade, base legal aplicável, responsáveis, compartilhamento, retenção, canal para titulares e procedimentos de atendimento e incidentes. Política publicada e banner não comprovam, sozinhos, conformidade com a LGPD.
- [ ] Chaves privadas de API, tokens e senhas fora do código, dos artefatos distribuídos ao usuário, de URLs e de logs. Configurações públicas exigidas por SDKs não são tratadas como segredos, mas continuam sujeitas a restrições de uso e permissões adequadas.
- [ ] Arquivos de configuração com segredos (como `.env`, quando utilizado), backups, dumps, credenciais e exports fora dos arquivos públicos e do versionamento. Verificar que solicitações HTTP a esses arquivos não retornam seu conteúdo. Se houve exposição, remover o acesso e rotacionar os segredos afetados.
- [ ] Login real, **quando necessário ao produto**, validado pelo servidor ou provedor de identidade; não simular autenticação com uma flag no navegador. Se o projeto gerencia senhas, usar infraestrutura apropriada e hashing seguro; nunca guardar senhas em texto puro.
- [ ] Administração protegida por autenticação e autorização no servidor em todas as rotas, APIs e mutações, incluindo acesso direto e usuários sem privilégio.
- [ ] Debug, credenciais de demonstração e ferramentas internas desativados ou protegidos em produção. Manter observabilidade apropriada, sem dados sensíveis ou detalhes internos nas respostas públicas.
- [ ] Stack traces, consultas, caminhos internos e mensagens de SDK não são expostos ao usuário; erros públicos são úteis e registros internos são controlados.
- [ ] Dados enviados validados no servidor: tipos, limites, escopo, campos permitidos e regras relacionais. A validação do navegador não é a única proteção.
- [ ] Uploads protegidos por permissões e limites de tamanho, quantidade e formato; conferir extensão, tipo e conteúdo quando aplicável, sem confiar apenas no MIME informado pelo cliente. Gerar nomes seguros, impedir execução e acesso indevido, e considerar arquivos compactados, conteúdo ativo e análise de malware conforme o risco.
- [ ] Em bancos SQL, usar consultas parametrizadas ou parâmetros seguros do ORM; não concatenar entradas em comandos. Validar identificadores dinâmicos por lista permitida. Em bancos NoSQL, validar também operadores, filtros e estrutura de consultas.
- [ ] Saídas e conteúdo de usuário tratados de acordo com o contexto para prevenir XSS; não renderizar HTML não confiável diretamente. Mutações autenticadas por cookies têm proteção contra CSRF conforme a arquitetura.
- [ ] Limites de tentativas e proteção contra abuso nos endpoints aplicáveis, como login, cadastro, recuperação de senha e uploads. Considerar origem e conta, armazenar o controle de forma compatível com múltiplas instâncias e testar os caminhos de repetição; não depender apenas de bloqueio no botão.
- [ ] Headers de segurança definidos e testados conforme a aplicação: CSP, proteção contra enquadramento, `nosniff`, Referrer-Policy e HSTS quando apropriado ao domínio de produção. Cookies de sessão usam `HttpOnly`, `Secure` e `SameSite` conforme o fluxo suportado.
- [ ] CORS restrito às origens, métodos e headers necessários; não habilitar acesso entre origens sem necessidade, nem combinar credenciais com origem curinga. CORS não substitui autenticação, autorização ou proteção CSRF.

## 16. Revisão de acabamento e funcionamento

Executar a revisão abaixo nos fluxos relevantes, com conteúdo realista e nos tamanhos de tela suportados:

- [ ] Corrigir rolagem vertical: conteúdo longo acessível, rolagem de modais funcional e scroll da página restaurado após fechar menus. Evitar múltiplas áreas de rolagem concorrentes sem finalidade clara.
- [ ] Corrigir links quebrados, destinos vazios, botões sem ação e controles que parecem interativos sem serem.
- [ ] Verificar abertura, navegação, fechamento e foco do menu mobile.
- [ ] Conferir favicon, título da aba, metadados e prévia social na versão publicada, não apenas no ambiente local.
- [ ] Revisar os links do footer e a disponibilidade das páginas de contato, privacidade e termos.
- [ ] Conferir 404 com uma URL inexistente e não apenas acessando diretamente o arquivo da página de erro.
- [ ] Revisar ano, edição, datas, horários, fuso e status de encerramento. Ano de edição e datas históricas não devem ser substituídos automaticamente pelo ano atual; copyright segue a política do projeto.
- [ ] Otimizar imagens com dimensões, qualidade, compressão e formatos adequados. Declarar tamanho para reduzir mudanças de layout; adiar imagens fora da primeira tela e preservar prioridade das imagens principais.
- [ ] Conferir mensagens de sucesso e erro para salvar, enviar, copiar, importar, exportar e excluir. Não exibir sucesso antes da confirmação efetiva da operação.
- [ ] Limpar formulários de criação ou envio somente após sucesso confirmado e quando o fluxo pedir uma nova entrada. Em falhas, preservar os valores; em edição, manter ou atualizar os dados salvos em vez de apagar o formulário indiscriminadamente.
- [ ] Remover conteúdo provisório de protótipo, nomes fictícios, texto de demonstração e placeholders que fingem ser conteúdo final. Preservar placeholders de input que ajudem o preenchimento, sem substituir o label.
- [ ] Remover menus e opções sem função, itens duplicados e atalhos para funcionalidades que não existem.
- [ ] Corrigir overflow horizontal no mobile sem apenas esconder conteúdo que o usuário precisa acessar. Tabelas ou códigos largos podem ter rolagem própria identificável.
- [ ] Fazer a logo principal ser clicável e apontar para a home adequada ao contexto público ou autenticado, com nome acessível.
- [ ] Tornar contatos de telefone clicáveis com `tel:`, quando publicados, e conferir links reais de redes sociais. Links que abrem nova aba têm comportamento e proteção apropriados.
- [ ] Testar a interface com texto longo, mensagens de validação, rede lenta, falha de rede e tamanho de fonte aumentado.

## 17. Direção visual do Design System

Estas são preferências explícitas para projetos novos. Aplicam-se à aparência e à comunicação da interface; a arquitetura de sistemas continua definida pelas necessidades técnicas. Não representam proibições universais de boas práticas. Uma exceção exige uma necessidade concreta do produto ou um briefing visual explícito.

Evitar como padrão:

- gradientes roxos e azuis;
- neon sobre fundo preto;
- efeito de vidro nos cards;
- sombras desproporcionais;
- eyebrow ou sobretítulo em todos os títulos;
- tags de “ao vivo” como recurso visual padrão;
- chips coloridos como padrão de organização;
- ícones coloridos nos KPIs apenas como decoração;
- pílulas verdes com setas usadas como enfeite ou sinal de crescimento sem contexto;
- emojis nos títulos;
- ícones de brilhos como ornamento genérico;
- gráficos em rosca com total no meio;
- muitas cores nos gráficos;
- sparklines pequenas que não permitem interpretar tendência ou escala;
- saudações genéricas como “bem-vindo de volta” sem utilidade para a tarefa;
- faixas coloridas nas bordas de cards e seções apenas para ornamentar.

Priorizar hierarquia tipográfica, alinhamento, espaçamento, contraste e conteúdo. Usar cores com significado consistente e suficiente para diferenciar as séries ou estados necessários. Para gráficos, escolher a representação a partir da pergunta e da comparação que o usuário precisa fazer; tabelas, barras e linhas legíveis são alternativas quando adequadas. Não inventar métricas, tendência, atualização em tempo real ou notificações para preencher a composição.

## 18. Escolhas que devem ser refeitas em cada projeto

Definir conforme as necessidades do produto, sem herdar automaticamente dos projetos anteriores:

- linguagens, ferramentas de interface, modelos de execução e renderização;
- necessidade de backend, persistência, processamento local ou serviços externos;
- organização dos arquivos e módulos, convenções de código e referências entre componentes;
- processo de dependências, reprodução do ambiente, verificações e geração de artefatos;
- armazenamento, autenticação, infraestrutura e mecanismos de consistência;
- identidade visual, temas, tipografia, ícones, bordas e larguras de conteúdo;
- papéis de acesso, regras de negócio, limites e contratos compartilhados;
- nomes e fontes de configuração, precedência de valores e isolamento dos ambientes;
- domínio, contato, identificadores de integrações e critérios de retenção;
- instalação no dispositivo, notificações, medição de uso, controles de consentimento e confirmação de sucesso;
- controle de versão, revisão, integração, publicação e reversão de alterações.

Nenhuma linguagem, biblioteca, provedor, estrutura de pastas ou ferramenta específica é obrigatória por este guia. As decisões devem atender ao novo produto e registrar suas consequências. Padrões de interoperabilidade, segurança e acessibilidade continuam sendo critérios aplicáveis à plataforma escolhida.

## 19. Ficha inicial para copiar

Preencher antes de aplicar este guia como instrução do novo projeto:

```text
Nome e objetivo:
Público e fluxos principais:
Critérios de aceite:
Fora do escopo:
Tecnologias, modelo de execução e justificativa:
Processo de dependências e reprodução do ambiente:
Organização e convenções:
Páginas públicas e privadas:
Papéis e permissões:
Dados pessoais e finalidades:
Persistência e contratos compartilhados:
Ambientes, destinos e precedência de configuração:
Design System e dispositivos prioritários:
Integrações e escolhas de consentimento:
Verificações e procedimentos de validação:
Domínio e contato:
Fluxo de revisão e publicação:
```

## 20. Critério de conclusão

- [ ] A entrega atende aos critérios de aceite e ao escopo aprovado.
- [ ] Entradas, permissões e consistência foram verificadas na camada confiável responsável pelas operações; quando houver backend, também no servidor.
- [ ] Ambientes e dados estão isolados; não há credenciais ou exports reais no controle de versão.
- [ ] Estados de interface, acessibilidade e responsividade foram tratados.
- [ ] Contratos, relatórios e exportações permanecem coerentes.
- [ ] Páginas públicas têm metadados, contato e artefatos de publicação aplicáveis.
- [ ] Validações foram executadas e falhas/limitações foram informadas.
- [ ] Documentação e instruções refletem o resultado final.
- [ ] Os checklists de publicação, segurança e acabamento foram preenchidos com evidências ou justificativas de não aplicação.
- [ ] A direção visual respeita as preferências definidas ou documenta as exceções acordadas.
- [ ] O estado da entrega está explícito: local, enviado para revisão ou publicado.

## Origem do guia

O guia nasceu da revisão da Pokédex e do site do DevFest, incluindo contratos, permissões, ambientes, relatórios, acessibilidade, páginas públicas e publicação. Os exemplos foram generalizados para permitir seu uso independente dos repositórios, ferramentas e fornecedores de origem. As preferências visuais foram definidas explicitamente pelo responsável pelos projetos.

## Referências externas para revisão

Consultar as versões vigentes ao iniciar cada projeto; estas fontes orientam a revisão e não certificam o produto automaticamente.

- [WCAG 2.2 — W3C](https://www.w3.org/TR/WCAG22/): contraste, teclado, foco e demais critérios de acessibilidade.
- [ANPD — Guia de segurança para agentes de tratamento de pequeno porte](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-publica-guia-de-seguranca-para-agentes-de-tratamento-de-pequeno-porte): orientação para medidas de proteção de dados pessoais; avaliar aplicabilidade ao projeto.
- [OWASP — File Upload](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html).
- [OWASP — SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html).
- [OWASP — Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html).
- [OWASP — HTTP Headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html).
- [OWASP — CSRF Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).
