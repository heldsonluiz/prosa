# Preparação técnica e evidências de publicação

## Estado

**Especificação documental consolidada em 30/11/2026.** Procedimentos, critérios e responsabilidades definidos; implantação externa, contratos efetivos e evidências de produção continuam sem execução. A fundação local tem lint/tipos/builds e conferência HTTP registrados no README; não satisfaz por si os gates abaixo. As condições de fornecedores nesta seção registram consulta documental datada, sem conta/configuração existentes.

Plano operacional derivado de C1, datado de 29/11/2026. Não é infraestrutura criada, runbook executável ou autorização para publicar. O [contrato técnico](../architecture/implementation-contracts.md) define os mecanismos; este documento reúne a configuração, os procedimentos e as evidências necessárias. O objetivo desta lista é substituir pendências vagas por evidências verificáveis, sem afirmar que estão concluídas.

## Instalar, atualizar e demonstrar

Cada instalação usa o mesmo código com serviços/credenciais próprios. Guia executável futuro: pré-requisitos/versões; exemplo de configuração sem segredos e precedência; Google/origens/callbacks Dex/Admin; banco/migração/papel; bucket/entrega; evento/email bootstrap e setup persistido; seed sintético em banco vazio; builds/deploy separados; verificação integrada; atualização/migração compatível e recuperação testada. Não inventar comandos ou prometer hospedagens alternativas antes de testar.

Demo: **Encontro Prosa Tech**, fictício, com conteúdo/empresas/palestrantes sintéticos e duas salas/trilhas independentes para teste. Cenário inicial sem botão, script periódico ou procedimento de restauração de fixtures; corrigir pela operação normal. Reexecutar seed não é reset seguro. Não reabrir evento ou apagar visitantes para corrigir apresentação. Backup por incidente e limpeza de dados reais continuam independentes.

Login público para participação 18+ autodeclarada; agenda/empresas são públicas. Contas/interações Google são reais. Manutenção da conta autentica sem novos termos de participação ou declaração 18+. Admin é restrito ao mantenedor; mostrar por captura/vídeo com dados sintéticos, sem credencial compartilhada/prévia pública. Demo expira participação em 7 dias desde adesão; job diário limpa após elegibilidade sem renovar por login. Aplicar a matriz de sessões/campos, preservar fixtures e não deduplicar ciclos eliminados. Não há piloto real comprovado.

Acesso sem configuração válida falha de forma segura e orienta setup, sem promoção pública. Novo evento/edição exige nova instalação, não reset ou transferência de pessoas. Atualizações usam migrações/contratos compatíveis entre dois deploys; por instalação, registrar versão e resultado, sem copiar banco antigo para outra edição.

## Dados confirmados da demonstração

| Campo                           | Valor informado pelo responsável em 29/11/2026 |
| ------------------------------- | ---------------------------------------------- |
| Responsável                     | Heldson Luiz da Silva                          |
| Suporte e privacidade           | heldsonluiz@gmail.com                          |
| Domínio-base                    | prosa.heldsonluiz.dev.br                       |
| Dex, conforme padrão aprovado   | app.prosa.heldsonluiz.dev.br                   |
| Admin, conforme padrão aprovado | admin.prosa.heldsonluiz.dev.br                 |

Valores de planejamento confirmados, sem DNS, conta, callback, certificado ou deploy verificados. Raiz não exige terceira aplicação. Usar os textos-base de [privacidade](privacy-demo-draft.md) e [termos](terms-demo-draft.md), consolidados em 30/11/2026, sem tratá-los como páginas já publicadas.

## Ambientes e configuração

- Local/teste: PostgreSQL local de teste e objetos sintéticos; OAuth de desenvolvimento com callbacks próprios quando necessário. Nenhum destino ou segredo dos projetos legados.
- Preview: não herda banco/arquivos/Google de produção; sem login real/publicação de dados até configurar ambiente de validação separado. Pode apresentar fixtures sem persistência real, explicitamente identificadas; não anunciar isso como fluxo integrado testado.
- Demo pública: uma instalação, dois projetos de aplicação, banco/Storage próprios, Google e credenciais da instalação. Preferência técnica por banco/objetos em São Paulo (`sa-east-1`) e funções `gru1`, condicionada à disponibilidade no plano e ao orçamento; registrar a região efetiva no provisionamento. Não inferir residência integral dos dados dessa preferência.
- Validar modo explícito `local`, `test`, `preview` ou `demo`; conferir ID da instalação, evento, host autorizado, banco e bucket antes de tarefa administrativa. Ausência/contradição de configuração falha de forma segura.

Contrato de configuração a materializar em exemplo sem segredos: identidade da instalação/evento, URLs Dex/Admin, URLs de banco runtime/migração, credenciais Google, segredo de autenticação, credenciais Storage exclusivamente no servidor, bucket, identificador do projeto, e-mail de ajuda, identidade do responsável, versões dos termos/privacidade e modo de retenção. Nomes finais das variáveis virão com código/configuração real; não documentar comandos fictícios.

Domínio-base, contato e responsável foram informados acima. DNS/callbacks, contas, região e destino privado de backups ainda precisam de configuração real/verificação antes de publicar. Isso não impede escrever a fundação local. Não preencher valores legais/operacionais desconhecidos com placeholders publicados ou inferir que o mantenedor autoriza divulgar qualquer dado pessoal.

## Retenção, tarefas e arquivos

Conta autenticada que nunca teve participação/equipe: limpeza após 24 horas da criação, sem renovação por login. Conferir aquisição de vínculo antes de remover, com proteção contra concorrência; ex-membros seguem retenção própria. A tarefa diária pode remover depois do instante de elegibilidade; não prometer execução no minuto exato nem tratar atraso como extensão por login.

- Autorizar ou negar cada leitura/mutação pelo prazo no servidor; bloqueio no vencimento não depende do job rodar pontualmente. Foto privada e caches não podem prolongar acesso.
- Executor diário inicial: lote idempotente para cadastros vencidos, participações, objetos pendentes e registros técnicos expirados. Usar exclusão mútua/lease curto, limites por lote, retentativa e checkpoint mínimo que não retenha identidade apagada indefinidamente.
- Definir papel responsável pela manutenção no Admin app, sem duplicar os mesmos agendamentos nos dois projetos. Endpoint de tarefa exige segredo de servidor e método/origem esperados, não sessão de visitante nem token em query string. Não criar console público de jobs.
- Conferir limite de execução/agendamento antes de publicar. A [documentação Vercel consultada em 29/11/2026](https://vercel.com/docs/cron-jobs/usage-and-pricing) limita cron no Hobby à execução diária e não garante minuto exato. Atraso não autoriza acesso a cadastro expirado; eventual mudança de produto de agendamento deve ser verificada na implementação.
- Exclusão de banco e objetos precisa tolerar falha parcial; UI não confirma remoção física concluída se objetos exclusivos continuam pendentes. Critério de liberação exige rotina efetiva, não somente remoção de cookie ou campo `expiresAt`.

Referência de execução: [vencimento e conclusão física](../architecture/implementation-contracts.md#vencimento-e-conclusão-física-da-limpeza). O bloqueio de acesso ocorre no prazo, a elegibilidade inicia a remoção e a conclusão é confirmada após banco/objetos. Job diário pode processar depois do vencimento; medir atraso e retentar sem manter finalidade expirada. Incluir convites terminais mesmo sem conta, snapshots após janela diagnóstica e recibos/objetos elegíveis. Para convites e snapshots, meta operacional de processar na próxima execução diária; não anunciar limite físico absoluto em caso de atraso/falha. Limites máximos de backups/logs sob controle da aplicação precisam de configuração comprovada, não são ampliados por essa meta.

A matriz dos contratos define sessões: participação vencida revoga Dex/QR pessoal; Admin vigente permanece autorizado; exclusão integral revoga as duas aplicações; revogação da equipe revoga Admin e preserva Dex autorizado.

## Logs e suporte

Logs de aplicação estruturados com request ID aleatório, código de operação/resultado, duração e categoria de erro. Não registrar corpo de formulário, e-mail, nome, tokens, URL completa com query, QR, cookie ou SQL com valores. Histórico de correção continua no registro de domínio e não é espelhado como log técnico.

Retenção técnica inicial de até 7 dias para os registros sob controle da aplicação; não conservar correlação permanente por pessoa. Reavaliar incidentes com escopo explícito, sem extensão silenciosa de retenção. Logs de fornecedor/backup não herdam esse prazo. A conferência de 30/11/2026 encontrou runtime logs Hobby de 1 hora e API/banco Supabase Free de 1 dia; conferir oferta e configuração ao publicar. Esses limites de observabilidade não comprovam destruição de todas as cópias dos provedores. Não afirmar remoção que o plano/serviço não oferece.

Suporte: e-mail configurado em Ajuda, copiável e com mailto verificado. Mantenedor acompanha relatos e indisponibilidade sem SLA contratado ou central de atendimento no MVP. Não enviar anexos/dados de diagnóstico automaticamente. Política aceita em 29/11/2026, B1: Mensagens de suporte enviadas por e-mail devem ser removidas da caixa operacional sob controle do mantenedor até 30 dias após o encerramento do atendimento. Não aplicar automaticamente os 7 dias do cadastro à conversa externa. Definir o encerramento pelo registro operacional da resolução/finalização da conversa e acompanhar a remoção, sem criar sistema de tickets no MVP. Conferir lixeira/itens enviados sob controle do mantenedor dentro da rotina de remoção; não prometer eliminação de cópias internas do provedor que a instalação não controla; informar diferenças relevantes na revisão final. A decisão é política documental, sem autorização para acessar ou apagar mensagens reais nesta etapa.

## Limites e abuso

Pontos iniciais para ensaio, não capacidade comprovada nem quotas comerciais:

| Superfície            | Proteção inicial a verificar                                                                                                                                                                                                                                           |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Listas                | Paginação de 20 itens, máximo de 50 por página; busca só nas superfícies aceitas                                                                                                                                                                                       |
| Corpo JSON            | Limite inicial de 64 KiB em mutações de formulário; campos com limites próprios                                                                                                                                                                                        |
| Upload                | 2 MB, tipos/dimensões/decodificação controlados, sem concorrência ilimitada                                                                                                                                                                                            |
| QR pessoal            | Uma renovação manual por vez na UI e limite inicial de 10 emissões/minuto por participação; renovação automática ao fim do ciclo de 120s                                                                                                                               |
| Mutações de interação | Limite inicial de 30 tentativas/minuto por participação, além de idempotência e autorização                                                                                                                                                                            |
| Login/convite         | Proposta inicial: 10 inícios de Google/minuto por contexto temporário de navegador e 20 convites/minuto por Admin; revalidar identidade/operação no servidor. IP compartilhado não deve ser o único motivo de bloquear uma comunidade; não revelar existência de conta |

Limites distribuídos precisam funcionar entre instâncias; contador só em memória não comprova proteção. Preferir mecanismo de persistência existente para pequenas janelas de contador/expiração, sem Redis/serviço pago por consequência. Identificador temporário de abuso, quando necessário, não pode conter contato nem funcionar como arquivo permanente de identidade após exclusão. Ajustar por ensaio e registrar motivo; não transformar meta de 100 contas em bloqueio automático do 101º cadastro.

Cenário de referência: 100 cadastros reais ativos em 7 dias e cerca de 10 usuários simultâneos; somar anônimos, fixtures, fotos, tarefas e leituras do Admin. Instrumentar pool, tempo de consulta, erros, payload/armazenamento e duração da limpeza. Se não couber no R$0, reduzir recurso/ajustar solução e revisar antes de abrir; nenhum upgrade ou excedente pago autorizado.

## Backup, restauração e atualização

Plano técnico inicial: cópia diária cifrada de banco, manifesto de schema/configuração não secreta e bytes dos objetos referenciados, retida por até 7 dias em destino privado independente. O responsável fornece o destino; verificar quotas, custo e eliminação das cópias antes de configurar. A frequência é decisão de engenharia sujeita a ensaio, não promessa de perda máxima/tempo de recuperação nem reabertura das alternativas de prazo retiradas da discussão. Sem destino/automação gratuitos verificados, o gate de publicação fica pendente; não autoriza serviço pago.

O [backup de banco do Supabase](https://supabase.com/docs/guides/platform/backups) não substitui cópia dos bytes do Storage. Não prometer que o plano gratuito produz automaticamente as cópias necessárias. Não guardar exports/segredos no Git, artifacts públicos ou preview. Retenção real de cópias sob controle do fornecedor precisa ser identificada separadamente, sem prometer que o aplicativo as apaga em 7 dias.

Para impedir restauração de identidade eliminada após um snapshot, manter manifesto de exclusão cifrado e restrito ao processo de restauração, com somente IDs locais de registros/objetos a suprimir e instante da eliminação. Retenção técnica máxima inicial de 8 dias, cobrindo a janela de cópias de 7 dias; expirar apenas depois de verificar que nenhuma cópia admitida para restauração ainda contém esses registros. Não guardar nome/e-mail/sub Google nem usar o manifesto para deduplicar recadastro, restaurar perfil ou investigar rede de contatos. Não é tombstone pessoal permanente; o tratamento está descrito no texto-base de privacidade e deve corresponder ao mecanismo implantado. Se o destino/provedor impuser cópias recuperáveis mais antigas, o plano não está validado: resolver essa diferença antes de prometer eliminação/restauração coerente, sem ampliar silenciosamente retenção.

Restauração fica com acesso público fechado: conferir ambiente/instalação/evento, versão e integridade do snapshot, reconciliar manifesto posterior, aplicar migrações compatíveis, recomputar prazos/guards e reaplicar revogações/encerramento antes de liberar. Snapshot anterior à perda de vínculo não pode reativar Admin/Editor/Sponsor; manter também registro mínimo de revogações/encerramento necessário à reconciliação, com a mesma janela limitada, sem tokens/contatos. Testar restauração em destino isolado com conta apagada depois da cópia, participação expirada, QR substituído e evento encerrado depois do snapshot. Após reconciliar o snapshot, revogar todas as sessões e QRs pessoais restaurados; invalidar também códigos de empresa restaurados até gerar/reimprimir os vigentes, evitando reativar um código substituído. Conferir os marcos monotônicos de setup, primeira adesão/trava de retenção e primeiro fuso publicado, mesmo se o snapshot anteceder esses fatos. A recuperação pode exigir novo login/reimpressão declarados como parte do incidente, mas não pode devolver privilégio ou código antigo por omissão. Só então transformar o plano em runbook executável.

Atualizar primeiro schema compatível, depois apps compatíveis, depois remover campos obsoletos em entrega própria. Conferir manifesto de versão dos dois apps e migrações. Falha de deploy não implica rollback de dados nem reset do evento; orientar recuperação pelo estado realmente aplicado e testar em banco sintético.

## Conteúdo de privacidade e termos

Público definido em 29/11/2026, opção 1: login público da demo para 18 anos ou mais, com autodeclaração antes do Google, separada dos termos, sem documento/data de nascimento. Conferir bloqueio da adesão sem declaração, registro autenticado com retenção limitada e informação de que isso não verifica idade. Consulta pública permanece aberta; política não se aplica automaticamente a forks. Revisar procedimento para eventual acesso indevido por menor antes de publicar.

Páginas versionadas na Dex, com versão/data e acesso público; atualização dos termos segue aceite antes do Google na próxima entrada, sem interromper sessão existente. Revisão precisa cobrir responsável/contato, dados e finalidades realmente utilizados, serviços, visibilidade, preferência de e-mail, retenção de evento versus demo, exclusão e limites das cópias externas. Informar o que acontece com logs/backups e mensagens de suporte; texto genérico não prova adequação da instalação.

Não inventar base legal, identidade ou transferência de dados como fato não verificado. Conteúdo final depende do responsável e da configuração; checklist é pauta para revisão, não parecer de conformidade ou texto final pronto para publicar. Referência de transparência: [aviso de privacidade ANPD](https://www.gov.br/anpd/pt-br/acesso-a-informacao/aviso-de-privacidade), cujo contexto não deve ser copiado para o Prosa como se fosse o mesmo tratamento.

## Atendimento e incidentes — procedimento documental

Responsável pela demo e pelo contato: Heldson Luiz da Silva, heldsonluiz@gmail.com. Procedimento escrito, não atendimento executado nem automação de e-mail. Não criar sistema de tickets ou exportação geral no Admin por consequência.

### Solicitação sobre dados

1. Registrar recebimento, finalidade, prazo aplicável e status com o mínimo de dados. Não tratar 30 dias de retenção do suporte como prazo de resposta.
2. Verificar titularidade de forma proporcional, preferindo autenticação da própria conta. Não aceitar posse de um endereço informado no formulário como prova suficiente nem pedir senha/token; documento ou dado sensível não é requisito padrão.
3. Distinguir edição de perfil, revogação do e-mail, remoção de conexão, exclusão e pedido de acesso/cópia. Encaminhar à operação apropriada; quando exigir assistência, limitar a manutenção técnica ao titular/instalação/recurso correto. A ausência de exportação geral no painel não elimina atendimento dos direitos aplicáveis.
4. Responder com o resultado ou impedimento fundamentado, sem expor contatos de outras pessoas. Confirmação/acesso seguem as modalidades e prazos do art. 19; não generalizar o prazo de 15 dias para toda e qualquer espécie de pedido. Se dados individuais já tiverem sido eliminados, informar isso e não tentar reidentificar agregados.
5. Encerrar a conversa quando resolvida/comunicada a decisão, registrar o marco e remover os registros de suporte sob controle em até 30 dias. Eventual conservação excepcional exige fundamento específico, escopo e prazo documentados, não armazenamento indefinido por padrão. Conferir também lixeira/cópias enviadas conforme condições do e-mail.

### Relato de uso por menor

1. Receber pelo contato de privacidade e verificar o relato de forma proporcional. Não inferir idade por aparência, nome ou opinião de terceiro; não criar cadastro de idade exata/documentos por conveniência.
2. Havendo indicação consistente de risco, o responsável avalia medidas protetivas e a hipótese aplicável ao tratamento mínimo do relato. A restrição 18+ da demo e o aceite de termos não justificam manter networking de menor nem retroativamente obter consentimento genérico.
3. A manutenção de conta permite autenticar/excluir sem declaração 18+ nem novos termos de participação. Se a entrada indevida for confirmada, interromper novas operações de participação por manutenção técnica autorizada e aplicar eliminação dos dados operacionais conforme a finalidade protetiva e obrigações aplicáveis. Isso não cria botão/estado de suspensão no Admin; manter consulta pública disponível. Verificar ambiente/instalação, registrar motivo mínimo e conferir o resultado, com atenção às outras pessoas conectadas.
4. Se o relato não se confirmar, preservar os direitos da pessoa, corrigir eventual restrição técnica e comunicar de forma adequada. Tratar registro do atendimento sob sua finalidade/prazo, sem expor a pessoa ao denunciante.

A [orientação ANPD sobre crianças/adolescentes](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-divulga-enunciado-sobre-o-tratamento-de-dados-pessoais-de-criancas-e-adolescentes) exige avaliação do melhor interesse no caso concreto; autodeclaração não é prova de idade.

### Incidente de segurança

Conter e proteger o acesso sem apagar evidência necessária; registrar ciência, sistemas/dados afetados, medidas e risco. Revogar credenciais/sessões/códigos quando necessário, conferir alcance e não enviar segredos ao suporte. Avaliar comunicação à ANPD/titulares quando houver risco ou dano relevante, observando a regra de três dias úteis e eventuais ressalvas/regime aplicáveis, sem tratar todo bug como incidente notificável nem esperar terminar a investigação para avaliar o prazo. Consultar o [procedimento oficial ANPD](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis?sck=direto).

Corrigir, verificar recuperação/retencão/revogação e documentar o encerramento. Não criar ferramenta pública de incidentes nem prometer SLA nesta demo. Comunicação real depende da autorização e responsabilidade do mantenedor; esta documentação não autoriza envio de e-mails/mensagens ou notificações nesta sessão.

### Correspondência de texto e operação

Usar a matriz de finalidade da política para conferir necessidade, hipóteses jurídicas, prestadores e controles antes de abrir dados reais. Os termos descrevem a relação de uso; consentimento de e-mail, campos opcionais e regra etária não são uma autorização única. A [LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), contratos efetivos e mecanismos de transferência aplicáveis precisam corresponder à implantação; o fechamento editorial não substitui essa conferência.

## Matriz de evidências

| Gate     | Evidência antes de liberar                                                                                                | Estado nesta rodada                                                                     |
| -------- | ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| G-DB     | Migrações/role/pool e concorrência; marco estatístico fixado na primeira adesão                                           | Não executado                                                                           |
| G-AUTH   | Google, isolamento por app, manutenção sem adesão/novos aceites, sessões por escopo, último Admin e convites concorrentes | Não executado                                                                           |
| G-UX     | Componentes, contraste, teclado, texto ampliado, câmera e manutenção sem barreiras de participação                        | UI-base conferida por HTTP; contraste/teclado/câmera das jornadas ainda não verificados |
| G-AGENDA | Publicação de agenda e ficha/logo de empresa, conflitos/fuso e revisão concorrente                                        | Não executado                                                                           |
| G-QR     | Expiração/rotação na confirmação, reenvio e encerramento concorrente; correção por ocorrência                             | Não executado                                                                           |
| G-FILES  | Validação, rascunho/vigente/privado, substituição, vencimento de diagnóstico e limpeza por referência                     | Não executado                                                                           |
| G-DATA   | Matriz de limpeza, convites terminais sem conta, visitas consolidadas e agregados sem identidade                          | Não executado                                                                           |
| G-OPS    | Destinos/configuração, carga, atrasos/retestes de limpeza e restauração sem recuperar estado expirado                     | Não executado                                                                           |
| G-TEXT   | Textos-base, contato, links, versão, exceção de manutenção e prazos coerentes com operação                                | Revisão documental concluída; conferir correspondência na implantação antes de publicar |
| G-SOURCE | Origem/commit/arquivos e avisos de cada parte migrada                                                                     | Declaração de autoria registrada; extrações não iniciadas                               |
| G-ACCEPT | Relatório da versão com evidências, limitações e aceite explícito do responsável                                          | Não executado                                                                           |

O plano de implementação segue o [roadmap](../roadmap.md). Encerrar especificação não equivale a marcar esses gates como concluídos. Pesquisa externa e piloto real continuam fora do alcance das evidências produzidas nesta rodada.

## Fornecedores — conferência documental de 30/11/2026

### Limites da conferência

Consulta às fontes oficiais para o plano de demonstração de R$0. São condições publicadas, não evidência da conta/configuração do mantenedor, contratação de DPA, saldo disponível ou teste de capacidade. Fechar este levantamento não autoriza provisionar serviços. Identidade/contato/domínios permanecem em [preparação operacional](readiness.md).

### Condições consultadas

| Serviço             | Uso aprovado                                           | Informação da fonte oficial                                                                                                                | Consequência para o Prosa                                                                                                                                                                                                                                                                                                                     |
| ------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Supabase Free       | PostgreSQL e Storage; sem Auth/Data API para o domínio | Oferta: banco de 500 MB, arquivos de 1 GB, até 2 projetos ativos e pausa após uma semana de inatividade; logs API/banco listados por 1 dia | Dimensionar também fixtures, histórico, imagens e limpeza; não anunciar disponibilidade/capacidade comprovada nem usar limite de MAU do produto Auth como capacidade do Prosa. [Preços](https://supabase.com/pricing)                                                                                                                         |
| Supabase, backup    | Origem do banco/objetos                                | Free é orientado a fazer exports e manter cópias independentes; backup de banco não contém bytes do Storage                                | O plano de cópia diária cifrada por 7 dias é responsabilidade da instalação, não recurso gratuito automaticamente pronto. [Backups](https://supabase.com/docs/guides/platform/backups)                                                                                                                                                        |
| Supabase, região    | Região primária pretendida próxima ao público          | São Paulo (`sa-east-1`) aparece na lista; região do projeto não é alterada diretamente depois de criada                                    | Preferência técnica por São Paulo, condicionada à disponibilidade efetiva no Free e ao orçamento; documentar alternativa antes de configurar. [Regiões](https://supabase.com/docs/guides/platform/regions)                                                                                                                                    |
| Vercel Hobby        | Hospedagem da Dex/Admin de portfólio                   | Hobby é destinado a uso pessoal não comercial; funções têm região configurável e o padrão publicado é `iad1`                               | A demo pessoal se planeja no Hobby; um fork comercial não herda promessa de gratuidade. Preferir `gru1` se disponível no plano, sem presumir localização pela URL. [Planos](https://vercel.com/pricing), [configuração de região](https://vercel.com/docs/functions/configuring-functions/region), [regiões](https://vercel.com/docs/regions) |
| Vercel, logs        | Diagnóstico das aplicações                             | A janela publicada de runtime logs no Hobby é de 1 hora                                                                                    | Não prometer que haverá 7 dias no painel. Política de até 7 dias para registros controlados pela aplicação é teto separado; não ativar log drain/add-on pago por consequência. [Runtime logs](https://vercel.com/docs/logs/runtime)                                                                                                           |
| Vercel, agendamento | Rotina diária de manutenção                            | Cron no Hobby tem frequência diária e precisão por hora, não minuto garantido                                                              | Autorizar acesso pelo prazo real no servidor; tarefa atrasada não prolonga participação. Conferir o produto de agendamento disponível na implementação. [Cron](https://vercel.com/docs/cron-jobs/usage-and-pricing)                                                                                                                           |
| Google              | Identidade e caixa Gmail de suporte                    | Política informa processamento possível fora do país do usuário; apagar no Gmail normalmente move para lixeira por até 30 dias             | Não afirmar residência integral no Brasil. Para cumprir remoção operacional do suporte, conferir também lixeira/itens enviados; não equiparar arquivar a apagar. [Privacidade](https://policies.google.com/privacy?hl=pt-BR), [exclusão de mensagens](https://support.google.com/mail/answer/7401?hl=en)                                      |

Os prazos de consulta/retenção anunciados em planos não comprovam destruição física de todas as cópias do fornecedor. Não usar essa tabela para prometer eliminação fora do controle da instalação. Reconferir condições na data de configurar/publicar e registrar alterações relevantes, sem alterar silenciosamente os textos.

### Localização e transferências

Preferência de planejamento: banco/objetos em São Paulo e funções próximas, quando disponíveis no plano sem custo. Isso não significa que identidade Google, suporte, telemetria, atendimento ou subprocessadores estejam integralmente nessa região. Os DPAs de [Supabase](https://supabase.com/legal/customer-resources/data-processing-addendum) e [Vercel](https://vercel.com/legal/dpa) contemplam processamento/subprocessadores e transferências; consultar termos aplicáveis à conta concreta.

Antes de aceitar dados reais, o responsável verifica finalidade, papel de cada prestador, países/fluxos relevantes, contrato/DPA aplicável e mecanismo válido de transferência conforme a [Resolução ANPD 19/2024](https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-19-de-23-de-agosto-de-2024). DPA genérico, região brasileira ou referência a cláusulas europeias não comprovam por si sós enquadramento brasileiro da instalação.

Não pedir consentimento genérico para “qualquer transferência” como atalho para essa verificação. Se a configuração não atender ao desenho e ao orçamento, bloquear abertura pública e revisar a instalação; não ativar serviço pago ou trocar fornecedor sem registro.

## Recuperação administrativa

Se nenhum Admin acessar, responsável técnico autorizado recupera vínculo manualmente no banco, sem comando dedicado, tela/segredo de emergência ou reset. Conferir ambiente/instalação/evento, identidade Google local verificada, estado anterior e motivo; alterar o mínimo e registrar responsável/instante. Reler e testar acesso no mesmo destino; revogar sessões conforme incidente. Não inventar ID do provedor, fundir contas ou reabrir bootstrap. O roteiro exato depende do schema real e deve ser documentado/ensaiado antes de uso operacional. Nenhuma escrita está autorizada pela especificação.
