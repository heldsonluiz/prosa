# Migração, procedência e achados do legado

Nenhuma capacidade está implementada no Prosa. Migração é por comportamento/entrega vertical, não porcentagem de código. Fontes analisadas: Pokédex `87ee3e4`, painel `d4c071b`; links fixos abaixo. Outros commits precisam de nova conferência. Reaproveitar núcleo/testes úteis, adaptar autorização/PostgreSQL e redesenhar UI; não copiar marca, credenciais, ambientes ou pessoas reais. Site institucional e multi-evento não são destinos.

## Cobertura e destino

- **Persistência Firestore e operações transacionais do legado** — Estratégia: Reimplementar em PostgreSQL, preservar invariantes; Destino proposto: core servidor; Entrega: R01–R02 e cada domínio; Verificação essencial: Migrações versionadas, constraints, concorrência e idempotência verificadas.
- **Setup do evento único e primeiro administrador** — Estratégia: Criar procedimento controlado; Destino proposto: Admin/ferramentas; Entrega: R03; Verificação essencial: Primeiro login público nunca concede administração; segundo evento não é habilitado.
- **Distribuição MIT e condições do código/assets de origem** — Estratégia: Registrar procedência e preservar avisos; Destino proposto: repositório/docs; Entrega: Cada extração, R13; Verificação essencial: Direitos esclarecidos antes da cópia; instalação com serviços próprios.
- **Login, sessão e retorno (`lib/auth.ts`, `components/auth`, autorização do painel)** — Estratégia: Adaptar e redesenhar; Destino proposto: Dex + Admin + core; Entrega: R01–R03; Verificação essencial: Identidade única, retorno autorizado e logout definido.
- **Usuário, perfil e onboarding (`modules/profile`, `modules/onboarding`)** — Estratégia: Adaptar contratos; redesenhar entrada; Destino proposto: contracts/core + Dex; Entrega: R01–R03; Verificação essencial: Não misturar usuário e participação nem exigir dados desnecessários.
- **Papéis, vínculos e autorização (`profile.authorization.ts`, `admin-authorization.ts`)** — Estratégia: Reespecificar e testar; Destino proposto: core + ambos; Entrega: R01–R03; Verificação essencial: Funções do evento, participação/administração separadas e revogação efetiva.
- **Gestão/seleção de múltiplos eventos e organizações, ausente no legado** — Estratégia: Excluído do plano pela ADR 0004; Destino proposto: Nenhum; instalações independentes; Entrega: R14 retirado; Verificação essencial: Cada evento/edição recebe domínio e par Dex/Admin próprios; sem gestão central.
- **Shell, navegação, ajuda, temas e componentes** — Estratégia: Redesenhar; extrair primitivas úteis; Destino proposto: ui + ambos; Entrega: R02/R03 e integrações R06–R08; Verificação essencial: Orientação, teclado, largura adequada à tarefa e módulos ocultos coerentes.
- **Catálogos e contratos duplicados (`src/contracts`, schemas em `modules`)** — Estratégia: Consolidar gradualmente; Destino proposto: contracts/core; Entrega: Em cada R; Verificação essencial: Um produtor não grava formato que o outro não consegue ler.
- **CRUDs, feedback, upload e tabelas (`src/components/admin`)** — Estratégia: Adaptar e redesenhar; Destino proposto: Admin + ui/core; Entrega: R03, R06–R12; Verificação essencial: Erros de campo, integridade, paginação/ordenação e confirmação.
- **Missão QR simples (`modules/missions`)** — Estratégia: Extrair regra e adaptar contexto; Destino proposto: ambos + core; Entrega: R04, módulo posterior; Verificação essencial: Publicar, completar uma vez e conferir resultado.
- **Leitura de QR (`modules/scanner`)** — Estratégia: Extrair motor e separar fluxos; Destino proposto: ui específica + ambos; Entrega: R07/R08; depois R04; Verificação essencial: Permissão, cancelamento, erro, repetição e retomada sem efeitos duplicados.
- **QR estático/pessoal, assinatura e referência curta (`modules/qr-code`)** — Estratégia: Adaptar/versionar; Destino proposto: contracts/core + ambos; Entrega: R07/R08; depois R04; Verificação essencial: Contexto, validade, origem e ausência de PII em código público.
- **Impressão/download de QR (`admin/qr-print`, scripts de QR)** — Estratégia: Adaptar; Destino proposto: Admin; Entrega: R07; depois R04/R09; Verificação essencial: Códigos imprimíveis por evento e destino correto.
- **Pontos, níveis e resumos (`config/scores`, `modules/progression`, `participant-summary`)** — Estratégia: Extrair cálculos; reespecificar política; Destino proposto: core + ambos; Entrega: R05, opcional; Verificação essencial: Sem dependência da experiência base; políticas e histórico sem retroatividade implícita.
- **Home e próximo objetivo (`modules/home`, home/page)** — Estratégia: Redesenhar orientação; Destino proposto: Dex; Entrega: R03–R09; Verificação essencial: Recomendações dependem de contexto e módulos disponíveis.
- **Palestrantes/palestras (`modules/talks`, CRUDs)** — Estratégia: Adaptar; Destino proposto: ambos + core; Entrega: R06; Verificação essencial: Publicação e relacionamentos válidos.
- **Programação, trilhas e preview (modules/schedule, editor administrativo)** — Estratégia: Extrair regras; redesenhar configuração; Destino proposto: ambos + core; Entrega: R06; Verificação essencial: Trilhas livres, fuso do evento, conflitos e limite textual coerente.
- **Exportação da programação (editor e relatórios)** — Estratégia: Adaptar, sem bloquear consulta de agenda; Destino proposto: Admin/core; Entrega: R12; Verificação essencial: Mesmos filtros/horários/limites da agenda; funcionalidade posterior.
- **Avaliações e abertura/fechamento de avaliação** — Estratégia: Adaptar; Destino proposto: Dex + Admin operacional; Entrega: R06, extensão opcional; Verificação essencial: Janela e elegibilidade verificadas na gravação; histórico preservado.
- **Avisos, leitura, contador e publicação (`modules/notices`, Admin notices)** — Estratégia: Adaptar sem depender de push; Destino proposto: ambos; Entrega: R06, extensão opcional; Verificação essencial: Ler sem aceitar notificações; publicação com escopo e estado explícitos.
- **Empresas/estandes e visitas (`modules/companies`, CRUD)** — Estratégia: Adaptar e redesenhar; Destino proposto: ambos; Entrega: R07; Verificação essencial: Participante lê QR do estande; visita única, sem consentimento comercial implícito.
- **Patrocinadores e associação a prêmios (`src/models/sponsor`, catálogo)** — Estratégia: Reavaliar estrutura; preservar papel; Destino proposto: Admin/core; Entrega: R07 extensão, R11; Verificação essencial: Patrocinador não é confundido com estande ou organização cliente.
- **Passaporte, coleções e conquistas (`modules/passport`)** — Estratégia: Extrair agregação; redesenhar navegação; Destino proposto: Dex/core; Entrega: R07 extensão, R09; Verificação essencial: Denominadores respeitam módulo/atividade disponíveis e histórico.
- **Consentimento e contatos autorizados (`company-contact*`, exports)** — Estratégia: Adaptar contrato e finalidade; Destino proposto: ambos/core; Entrega: R07 extensão, R12; Verificação essencial: Revogação é conferida antes de nova exportação.
- **Networking, interesses e habilidades (`modules/networking`, profile)** — Estratégia: Adaptar e redesenhar interação; Destino proposto: Dex/core; Entrega: R08; Verificação essencial: Conexão direta por QR para ambas as pessoas; e-mail só com escolha explícita.
- **Missões com validação humana e equipe de empresa** — Estratégia: Adaptar; Destino proposto: Admin mobile + Dex leitura; Entrega: R09; Verificação essencial: Operador só valida recursos permitidos; fluxo rápido no celular.
- **Missões automáticas, pré-requisitos e links** — Estratégia: Extrair regras; tornar dependências explícitas; Destino proposto: ambos/core; Entrega: R09; Verificação essencial: Sem ciclos; dependências de módulos indisponíveis impedem publicação.
- **Palavras-chave, quizzes e tentativas (`mission-keyword*`, `mission-quiz*`)** — Estratégia: Extrair e adaptar; Destino proposto: ambos/core; Entrega: R09; Verificação essencial: Respostas corretas não chegam ao cliente; concorrência respeita tentativas.
- **Tags e descobertas (`modules/tags`, CRUD)** — Estratégia: Adaptar; Destino proposto: ambos/core; Entrega: R09; Verificação essencial: Descoberta idempotente e aparência configurável.
- **Tickets, conversão e livro de transações (`modules/tickets`)** — Estratégia: Extrair cálculo; reespecificar política; Destino proposto: ambos/core; Entrega: R10; Verificação essencial: Saldo e taxa verificáveis, limites e consequências antes de confirmar.
- **Recompensas, catálogo, estoque e resgate (`modules/rewards`)** — Estratégia: Extrair invariantes; redesenhar atendimento; Destino proposto: Admin mobile + Dex; Entrega: R10; Verificação essencial: Última unidade disputada não gera duas entregas; sem saldo negativo.
- **Sorteios, ponderação, fechamento e candidatos (`modules/raffles`)** — Estratégia: Extrair e adaptar; Destino proposto: Admin/core; Entrega: R11; Verificação essencial: Política, snapshot e vencedor auditáveis; retomada idempotente.
- **Simulação de sorteios e telão (`raffle-simulation*`, display/raffles/live)** — Estratégia: Adaptar com isolamento; Destino proposto: Admin + visualização operacional; Entrega: R11; Verificação essencial: Simulação não altera evento real; telão não expõe dados indevidos.
- **Bloqueios, encerramento e controles de avaliação/serviços** — Estratégia: Consolidar matriz de estados; Destino proposto: core + Admin; Entrega: R01–R11; Verificação essencial: Não substituir fechamento da economia pelo encerramento genérico do evento.
- **Analytics de público, jornada, visitas, avaliações e tickets** — Estratégia: Extrair cálculos; reavaliar perguntas; Destino proposto: Admin/core; Entrega: R12; Verificação essencial: Origem, janela, escopo e denominador explícitos.
- **CSV de credenciamento, conciliação e cobertura** — Estratégia: Extrair pipeline; revisar contrato; Destino proposto: Admin/core; Entrega: R12; Verificação essencial: Temporário, correspondência ambígua bloqueada, nenhum consentimento inferido.
- **CSV/PDF/XLSX, contatos e histórico individual** — Estratégia: Extrair; distinguir finalidades; Destino proposto: Admin/core; Entrega: R12; Verificação essencial: Autorização, fórmulas/valores seguros, campos permitidos e fidelidade ao filtro.
- **Push e instalação no dispositivo/PWA (não é instalação do produto no servidor)** — Estratégia: Adaptar e validar plataforma; Destino proposto: ambos/core; Entrega: R13 extensão opcional; Verificação essencial: Recusa não impede uso; entrega observável, sem duplicação insegura.
- **Cache, revalidação, índices e listeners** — Estratégia: Reespecificar contexto; Destino proposto: core + ambos; Entrega: Todas, carga em R13; Verificação essencial: Isolamento, custo e visibilidade de publicação testados.
- **Seeds/reset/scripts de manutenção** — Estratégia: Reescrever proteções antes do uso; Destino proposto: ferramentas operacionais; Entrega: R02, R13; Verificação essencial: Destino explícito, fixtures sintéticas e nenhuma credencial de origem.
- **Testes de domínio, segurança e contratos** — Estratégia: Extrair como caracterização; Destino proposto: packages + testes de integração; Entrega: Cada R; Verificação essencial: Caracterizar regras, testar autorização/escopo e adaptar Firestore para PostgreSQL.
- **DevFest, Halloween, cores, mascote, trilhas, textos e datas fixas** — Estratégia: Não portar apresentação/configuração como padrão; Destino proposto: presets futuros, se aprovados; Entrega: R02, R06; Verificação essencial: Nenhuma marca ou dado de cliente vira regra global.
- **Páginas públicas e APIs do site institucional** — Estratégia: Fora do escopo; Destino proposto: Nenhum app adicional; Entrega: Não migrar; Verificação essencial: Admin pode manter conteúdo necessário ao app sem recriar o site.

## Registro por extração

Registrar R/B/capacidade, commit/caminhos, titularidade/licença/avisos, comportamento/testes preservados, decisão (extrair/adaptar/redesenhar/adiar/excluir com aprovação), diferenças e motivo, contratos/escopos, evidências e limites. Conferir direitos antes de copiar; autoria declarada não audita dependências/assets. Não mover operação mobile para Admin apenas renomeando rota. Capacidade fora do MVP continua rastreada, não silenciosamente descartada.

## Licença do Prosa

A licença aceita é [MIT](../../LICENSE), conforme [ADR 0003](../decisions/0003-open-source-single-event-mvp.md). Permite uso, modificação e distribuição, inclusive comercial, com preservação dos avisos exigidos. Não exige publicar modificações privadas nem enviar contribuições ao repositório original.

O arquivo de licença cobre o material que seus titulares podem licenciar. Não substitui avisos e condições de dependências, código ou assets de terceiros.

Referência: [texto MIT na Open Source Initiative](https://opensource.org/license/mit).

## Inspeção inicial

- **Painel do site, checkout d4c071b** — Evidência encontrada: LICENSE MIT com copyright 2022 GDG Uberlândia; Tratamento antes da extração: Preservar o aviso e a licença nas partes reaproveitadas; conferir avisos específicos.
- **Pokédex, checkout 87ee3e4** — Evidência encontrada: Não foi encontrado arquivo de licença nem declaração no package.json/README inspecionados; Tratamento antes da extração: Autoria própria com auxílio de IA declarada em 29/11/2026; registrar origem e conferir dependências/avisos por extração.
- **Dependências e assets** — Evidência encontrada: Auditoria completa ainda não realizada; Tratamento antes da extração: Verificar licenças/avisos no momento da seleção e extração.

Ausência de licença na origem não demonstra que o material está disponível sem condições. A escolha MIT do Prosa não resolve automaticamente titularidade de contribuições anteriores.

## Declaração de autoria da Pokédex — esclarecimento de Q16

Em 29/11/2026, Heldson Luiz informou que o código da Pokédex foi desenvolvido inteiramente por ele, com auxílio de IA. Registrar como declaração do responsável, não como resultado de auditoria independente do repositório ou das ferramentas utilizadas. O esclarecimento atende à dúvida sobre autoria/contribuições humanas do código próprio que será avaliado para migração ao Prosa sob a licença MIT já escolhida. Conferir por extração os arquivos/commit de origem, dependências, avisos e eventuais trechos de terceiros identificados; imagens, marcas, fotografias e outros conteúdos mantêm verificação própria. Não estender a declaração ao painel do site, não remover seus avisos MIT existentes nem alterar a licença do repositório original da Pokédex por consequência. Nenhum código ou asset foi extraído nesta etapa.

## Registro por capacidade

Pacote C1 aprovado em 29/11/2026: conferir procedência a cada capacidade extraída, sem exigir auditoria integral antecipada nem optar por reescrita completa por padrão. Continuar preservando avisos e mantendo fora da extração o material sem condições esclarecidas.
Na [matriz de migração](legacy-map.md), cada extração deve identificar origem/commit, arquivos, titularidade e licença/avisos pertinentes. Manter avisos obrigatórios no material copiado e organizar avisos de terceiros quando houver conteúdo concreto a registrar.

Substituir ou manter fora da distribuição o material cuja permissão ainda não esteja esclarecida. Isso não impede criar a estrutura, a documentação ou código próprio do Prosa.

## Assets e dados

Licenciar código não autoriza reutilizar automaticamente logos, marcas, fotografias ou conteúdo de palestrantes. A demonstração usa identidade própria e fixtures sintéticas.

Credenciais, arquivos de ambiente, dados pessoais e exports não entram na distribuição. A licença do repositório não define a política de privacidade dos participantes.

## Achados observados — F01–F21

São achados do código legado e riscos inferidos, não teste com usuários ou comportamento aprovado para Prosa. Regras atuais pertencem ao produto/contratos; observação antiga não as substitui.

- **F01** — Login mantém espera mínima de 2 s, mesmo com sessão resolvida (E01); Atrito antes de uma ação presencial urgente; Alta; Remover espera artificial; mostrar estado real e dar recuperação de erro
- **F02** — Cinco passos informativos antes do perfil; não há atalho visível para pular no carrossel inspecionado (E02–E03); Tempo até a primeira ação e leitura sem contexto; Alta; Entrada curta e ajuda contextual; manter apresentação extensa como consulta opcional
- **F03** — Gênero e pelo menos um interesse são exigidos para salvar o perfil; existe opção de não identificação (E04); Coleta antes do benefício e impedimento de entrada para quem não quer responder; Alta; Definir mínimo necessário e justificar campos; propor enriquecimento progressivo e escolha explícita
- **F04** — Perfil contém `eventId`, papel único, saldos e campos pessoais; a identidade usa o evento da implantação (E04, E11); Acoplamento entre identidade, participação e funções da mesma pessoa na instalação; Crítica para migração; Separar usuário, participação, vínculos e efeitos financeiros/operacionais
- **F05** — A navegação inferior some em missões, passaporte, agenda, conexões e outras páginas principais (E05–E06); Retorno constante ao início e perda de orientação; Alta; Navegação estável nas áreas principais; exceções só para tarefas imersivas
- **F06** — O início acumula diversos resumos e atalhos; pontuação e passaporte têm grande destaque (E07); Competição entre a tarefa imediata e a gamificação; Média; Reorganizar em próximo passo, agenda e relações; benefícios lúdicos conforme configuração
- **F07** — O primeiro objetivo recomenda conexão quando a contagem é zero (E08); A recomendação pode não corresponder ao momento ou a um módulo habilitado; Média; Próximo passo contextual e explicável; módulos desativados não produzem instruções
- **F08** — O scanner inicia câmera ao montar e reúne modos de participante e operação em componente extenso (E09); Permissão inesperada, manutenção difícil e confusão de tarefa; Alta; Explicar finalidade antes do primeiro uso; núcleo de leitura compartilhado e fluxos separados
- **F09** — O parser de QR recebe origem/evento de uma configuração única; QR de usuário usa proteção própria (E10); QR entre contextos não pode autorizar acesso ou registrar no evento errado; Crítica para migração; Contexto verificado, versão de contrato, expiração e invariantes preservadas; não copiar segredos
- **F10** — XP e conversão usam constantes; 200 XP por ticket e ticket inicial são decisões atuais (E15–E17); Regra de uma edição virar regra de todos os clientes; Alta; Políticas explícitas e versionadas; não recalcular histórico silenciosamente
- **F11** — O significado de XP/tickets/resgates/sorteio exige explicação adicional em diálogo (E17, E20); Participante pode não compreender consequências de gastar saldo; Alta; Saldo, regra e efeito apresentados na ação; testar compreensão antes de habilitar economia
- **F12** — Operações, sorteios e atendimento vivem na Dex; papel altera a navegação (E06, E12, E20); Troca de contexto entre participar e operar; Alta; Propor área operacional mobile no Admin; validar com equipe antes de retirar caminhos equivalentes
- **F13** — Trilhas e cores são fixas da edição e o shell limita todas as telas a cerca de 430 px (E13–E14, E23); Eventos e telas grandes diferentes ficam presos ao mesmo modelo; Alta; Trilhas configuráveis e layouts por tarefa; preservar a qualidade mobile sem impor largura universal
- **F14** — A linguagem visual inclui temas sazonais, brilhos, gradientes e componentes ligados ao DevFest (E07, E14); Conflito com a identidade Prosa e as preferências visuais definidas; Média; Redesenhar a apresentação com tokens e hierarquia; não migrar decoração por padrão
- **F15** — O login recebe destino de retorno, mas a verificação de sessão do componente redireciona para `/home` (E01); Perda de um destino específico em parte dos caminhos de acesso; Alta; Testar links profundos antes/depois de autenticação; sem seletor no produto; preservar destino autorizado
- **F16** — Avisos e push dependem de configuração; a navegação do painel pode ocultar Avisos quando push está desligado (E22, A01); Conteúdo interno fica associado à permissão de um canal opcional; Média; Separar caixa de avisos da entrega push; ativação de push não deve ser pré-requisito da leitura
- **F17** — Contratos são sincronizados manualmente e caches dos dois apps têm invalidação independente (A02–A03); Conteúdo publicado no painel pode ainda não aparecer na Dex; Alta; Contrato único e política explícita de publicação/atualização entre deployments
- **F18** — Menu do painel separa Site e Pokédex; relatórios usam evento e abertura fixos (A01, A04); Organização interna do legado domina a tarefa do gestor; Alta; Organização/evento visíveis; preparar, operar e analisar como tarefas distintas
- **F19** — Upload de credenciamento é temporário e exportações têm finalidades diferentes (A08–A10); Reaproveitamento indiscriminado pode ampliar acesso a dados pessoais; Alta; Preservar temporariedade, origem e consentimento; separar relatório operacional de contatos autorizados
- **F20** — Limite de descrição é 250 no código; teste de exportação espera 450 (A11–A12); Confiança falsa na migração se a divergência for apenas copiada; Média; Registrar a incompatibilidade, decidir limite e unificar contrato, UI e testes
- **F21** — Entrega push ocorre dentro da requisição, com prazo e lotes (A07); Escala pode deixar destinatários sem entrega ou tornar repetição insegura; Alta antes de ampliar uso; Definir orçamento de entrega, estado por destinatário e retomada; fila apenas se justificada

## Achados adicionais de usabilidade

Os IDs U01–U08 foram incorporados da revisão complementar. Evidências, riscos e propostas mantêm-se separados; propostas não são automaticamente aprovadas. U01 afeta privacidade/remoção em R08 e XP futuro em R05; U02/U03 são módulos posteriores; U04–U08 orientam a UI base.

### U01 — Remover uma conexão também remove XP de duas pessoas

**Confirmado:** o diálogo informa a perda de XP para ambas as pessoas. O repositório subtrai o valor originalmente creditado dos dois perfis e exige saldo suficiente para isso. [Interface](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/networking/connection-card.tsx) e [regra](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/networking/connection.repository.ts).

**Risco:** uma escolha sobre relacionamento e visibilidade fica vinculada ao incentivo, inclusive afetando outra pessoa. Isso pode desestimular uma remoção desejada; não foi medido com participantes.

**Proposta:** decidir separadamente o significado de desfazer conexão, ocultar contato, bloquear interação e revogar compartilhamento. Nem todas essas capacidades precisam entrar no piloto. Avaliar a preservação do crédito por uma interação já realizada e definir prevenção de conexões repetidas para ganhar pontos; não transformar a proposta em regra sem decisão.

**Aceite a detalhar em R05/R08:** a pessoa compreende quem perde acesso e quais efeitos ocorrem. Testar remoção após conversão de XP, nova conexão, saldo insuficiente e ação simultânea. Não assumir que tickets existentes estejam incorretos sem rastrear a regra completa.

### U02 — Conversão começa com a quantidade máxima preenchida

**Confirmado:** o formulário inicializa a quantidade com todos os tickets conversíveis e oferece envio direto. Já existe chave de idempotência e bloqueio de envio durante processamento. [Fonte](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/tickets/ticket-conversion-form.tsx).

**Risco:** confirmar o valor padrão pode converter mais do que a pessoa pretendia.

**Proposta:** escolher uma quantidade explicitamente, com alternativa “Usar o máximo”, e mostrar antes do envio: XP usado, tickets recebidos e saldo resultante. Definir a confirmação conforme reversibilidade e custo da operação; não acrescentar diálogos a toda interação.

**Aceite em R10:** testar quantidade parcial, máxima, saldo alterado em outra aba e resposta perdida após confirmação. Manter validação no servidor e prevenção de duplicidade.

### U03 — Texto do resgate pode antecipar a entrega física

**Confirmado:** há diálogo de confirmação, mas sua descrição diz “Entregue [item] ao participante e consuma [tickets]” antes do resultado do servidor. O diálogo mostra item e custo, sem incluir o nome do destinatário no próprio resumo. [Fonte](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/rewards/reward-redemption-button.tsx).

**Risco:** a instrução pode ser interpretada como autorização para entregar antes de confirmar estoque, saldo e registro.

**Proposta:** resumo de evento, participante, item e custo → registrar resgate → resultado confirmado → orientação para entrega. Se for necessário controlar a entrega física separadamente, decidir esse estado e sua conciliação antes de implementá-lo.

**Aceite em R10:** operador identifica destinatário e resultado; a interface não libera entrega com resultado incerto. Reconectar permite consultar a mesma operação. Não presumir falha nas transações atuais por causa da redação.

### U04 — Foco após erro de perfil depende da troca de etapa

**Confirmado:** o formulário desabilita o foco automático em erros e foca o título quando a etapa muda. No envio inválido ou no retorno de erros de campo, selecionar a mesma etapa não executa novamente esse efeito; não há foco explícito no primeiro campo inválido nesse caminho. O avanço entre etapas já solicita foco na validação. [Fonte](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/profile/profile-form.tsx).

**Risco:** com teclado, leitor de tela ou formulário longo, o usuário pode não localizar o que precisa corrigir.

**Proposta e aceite em R02/R03:** resumo de erros com links ou foco no primeiro campo inválido depois de sua etapa estar visível; associar mensagem ao campo e preservar valores. Verificar erro na etapa atual e em outra etapa com teclado e leitor de tela. Não declarar contraste ou acessibilidade integralmente corrigidos sem avaliação visual e assistiva.

### U05 — Lista de conexões prioriza exposição e remoção sobre reencontro

**Confirmado:** a página renderiza a lista sem busca ou filtros próprios. O cartão apresenta e-mail quando disponível e um botão destrutivo de remoção sempre visível; a remoção já possui confirmação e rótulo acessível. [Página](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/app/%28app%29/connections/page.tsx) e [cartão](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/networking/connection-card.tsx).

**Proposta em R08:** busca por nome/empresa dentro das próprias conexões, indicação de quando ocorreu a interação e contato conforme visibilidade definida. Mover remoção para ações secundárias, preservando acesso por teclado e confirmação. Explicar o compartilhamento antes da conexão; a presença de e-mail entre conexões não prova acesso indevido.

**Aceite:** reencontrar uma pessoa sem percorrer toda a lista; estado específico para busca sem resultados; remoção permanece encontrável. A busca não vira um diretório de todos os participantes por efeito colateral.

### U06 — Agenda apresenta conteúdo, mas oferece pouca exploração

**Confirmado:** a tela agrupa atividades por intervalo e mostra data, trilha, descrição e palestrantes. Não oferece controles próprios de busca, filtros ou favoritos, nem links dos cartões para detalhes nessa página. [Fonte](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/app/%28app%29/schedule/page.tsx).

**Sugestão original em R06, parcialmente descartada:** busca e filtros da agenda não foram adotados no MVP; a decisão vigente é exibição cronológica em blocos, sem esses controles. A proposta original incluía busca/filtros por dia, trilha e horário, detalhe com local e conteúdo completo e retorno preservando posição/filtros. Testar “Minha agenda” com favoritos como incremento posterior; favorito não significa inscrição, reserva de vaga ou confirmação de presença.

**Aceite:** pessoa encontra uma atividade, identifica onde/quando ocorrerá e distingue alteração ou cancelamento. Lembretes dependem de canal e preferência próprios; não exigir permissão de push para consultar a agenda.

### U07 — Erro geral de rede do Admin fala em upload

**Confirmado:** o cliente central de API usa “O servidor não respondeu ao upload” para falhas de rede enquanto o navegador informa conexão, independentemente da operação. [Fonte](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/lib/admin-api/client.ts).

**Proposta e aceite em R02/R13:** mensagens coerentes com carregar, salvar, excluir ou enviar arquivo. Distinguir rejeição confirmada de resultado desconhecido. Em ações com efeito, consultar o registro antes de sugerir repetição; não mostrar sucesso presumido nem detalhes internos. O estado de conexão do navegador não garante que a requisição chegou ao servidor.

### U08 — Feedback global do Admin é transitório e substituível

**Confirmado:** o componente global mantém uma mensagem por vez; uma nova substitui a anterior. Mensagens de erro desaparecem após oito segundos, e sucesso após quatro. Há semântica de alerta/status e botão de fechar. Isso não prova ausência de erros locais nos formulários. [Fonte](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/components/admin/admin-feedback.tsx).

**Proposta e aceite em R02/R09:** toast como complemento; erro bloqueante permanece junto à tarefa até correção ou dispensa. Resgates e validações têm resultado consultável, sem depender de uma notificação temporária. Testar mensagens concorrentes, texto ampliado e retorno após sessão expirada.

## Evidências consultadas

Os links fixam a revisão analisada; mudanças posteriores no legado exigem nova comparação. Nenhum arquivo de ambiente, dado real ou credencial faz parte da análise.

- **E01** — Código/documento: [components/auth/login-experience.tsx](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/components/auth/login-experience.tsx).
- **E02** — Código/documento: [data/onboarding-steps.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/data/onboarding-steps.ts).
- **E03** — Código/documento: [modules/onboarding/onboarding-carousel.tsx](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/onboarding/onboarding-carousel.tsx).
- **E04** — Código/documento: [modules/profile/profile.schema.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/profile/profile.schema.ts).
- **E05** — Código/documento: [components/layout/route-layout.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/components/layout/route-layout.ts).
- **E06** — Código/documento: [components/layout/bottom-navigation.tsx](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/components/layout/bottom-navigation.tsx).
- **E07** — Código/documento: [app/(app)/home/page.tsx](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/app/%28app%29/home/page.tsx).
- **E08** — Código/documento: [modules/home/home-progress.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/home/home-progress.ts).
- **E09** — Código/documento: [modules/scanner/qr-scanner.tsx](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/scanner/qr-scanner.tsx).
- **E10** — Código/documento: [modules/qr-code/qr-code.contract.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/qr-code/qr-code.contract.ts).
- **E11** — Código/documento: [modules/profile/profile.service.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/profile/profile.service.ts).
- **E12** — Código/documento: [modules/profile/profile.authorization.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/profile/profile.authorization.ts).
- **E13** — Código/documento: [modules/schedule/schedule.schema.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/schedule/schedule.schema.ts).
- **E14** — Código/documento: [modules/schedule/schedule-presentation.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/schedule/schedule-presentation.ts).
- **E15** — Código/documento: [config/scores.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/config/scores.ts).
- **E16** — Código/documento: [config/tickets.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/config/tickets.ts).
- **E17** — Código/documento: [modules/tickets/ticket.repository.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/tickets/ticket.repository.ts).
- **E18** — Código/documento: [modules/rewards/reward.repository.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/rewards/reward.repository.ts).
- **E19** — Código/documento: [modules/raffles/weighted-draw.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/raffles/weighted-draw.ts).
- **E20** — Código/documento: [app/(app)/operations/page.tsx](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/app/%28app%29/operations/page.tsx).
- **E21** — Código/documento: [modules/missions/mission.schema.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/missions/mission.schema.ts).
- **E22** — Código/documento: [modules/notices/push-onboarding-prompt.tsx](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/notices/push-onboarding-prompt.tsx).
- **E23** — Código/documento: [components/layout/app-shell.tsx](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/components/layout/app-shell.tsx).
- **E24** — Código/documento: [modules/passport/passport.service.ts](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/passport/passport.service.ts).
- **E25** — Código/documento: [modules/companies/company-contact-control.tsx](https://github.com/heldsonluiz/pokedex/blob/87ee3e43753f097c5cc42e96566455416ef5b5dc/modules/companies/company-contact-control.tsx).
- **A01** — Código/documento: [src/components/admin/admin-navigation.ts](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/components/admin/admin-navigation.ts).
- **A02** — Código/documento: [docs/admin-cache.md](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/docs/admin-cache.md).
- **A03** — Código/documento: [src/contracts/README.md](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/contracts/README.md).
- **A04** — Código/documento: [src/helpers/event.ts](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/helpers/event.ts).
- **A05** — Código/documento: [src/components/admin/missions/missions-form.tsx](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/components/admin/missions/missions-form.tsx).
- **A06** — Código/documento: [src/lib/admin-api/response.ts](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/lib/admin-api/response.ts).
- **A07** — Código/documento: [src/back-features/notice-delivery.ts](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/back-features/notice-delivery.ts).
- **A08** — Código/documento: [docs/backend/registration-analytics.md](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/docs/backend/registration-analytics.md).
- **A09** — Código/documento: [src/lib/company-visitors-export.ts](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/lib/company-visitors-export.ts).
- **A10** — Código/documento: [src/lib/company-contacts.ts](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/lib/company-contacts.ts).
- **A11** — Código/documento: [src/lib/schedule-description.ts](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/lib/schedule-description.ts).
- **A12** — Código/documento: [src/lib/schedule-export-layout.test.ts](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/lib/schedule-export-layout.test.ts).
- **A13** — Código/documento: [src/components/admin/admin-data-table.tsx](https://github.com/gdg-uberlandia/lathrop/blob/d4c071b0291f284f2ed26056e58aa2af017cd990/src/components/admin/admin-data-table.tsx).
