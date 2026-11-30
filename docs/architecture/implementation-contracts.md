# Contratos técnicos do MVP

## Estado e responsabilidade

Especificação de engenharia de 29/11/2026, derivada de A1/B1/C1 e das regras aceitas de produto. Não é schema executável, migração aplicada ou integração testada. O [contrato de acesso](../product/access-and-participation.md) continua responsável pelas regras de produto; este documento define como implementá-las sem reabrir o escopo. Detalhes incompatíveis encontrados na implementação exigem registro e correção antes de alegar conclusão.

## Conexão, pacotes e migrações — Q01

- Runtime Node.js para persistência, autenticação e Sharp; não pressupor compatibilidade com Edge.
- Drizzle com **node-postgres (`pg`)**. Ajuste autorizado pelo responsável em 29/11/2026, substituindo apenas Postgres.js de A1 após a [incompatibilidade documentada pelo Supabase](https://supabase.com/docs/guides/database/postgres-js) com o pool de transação. A combinação anterior não é uma alternativa de produção aprovada.
- Usar o pool de transação do Supabase no runtime serverless, TLS com validação de certificado e pool local inicial de uma conexão por instância. Não usar prepared statements nomeados nem estado de sessão que precise sobreviver ao fim da transação. O total de instâncias ainda precisa de ensaio de carga/limites.
- URL de migração separada da URL do runtime, com permissões de alteração de schema; conferir conectividade e modo apropriado antes de aplicar. O papel do runtime não cria tabelas/roles nem concede privilégios. Tabelas de domínio não ficam acessíveis aos papéis públicos da Data API.
- Drizzle Kit gera migrações SQL revisadas e versionadas. Um executor controlado aplica por instalação, com bloqueio para impedir dois migradores concorrentes; não migrar automaticamente ao iniciar cada app ou callback Google. Não misturar histórico de migração do ORM com alterações automáticas independentes do autenticador.
- Mudanças compatíveis primeiro; retirar campos antigos só após Dex e Admin compatíveis estarem publicados. Conferir backup/restauração e executar em ambiente sintético antes de mudança destrutiva. Comandos e versões serão documentados somente depois de realmente disponíveis/verificados.

Referências: [conexões Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres), [transações e bloqueios PostgreSQL](https://www.postgresql.org/docs/current/explicit-locking.html) e [Drizzle com node-postgres](https://orm.drizzle.team/docs/get-started-postgresql).

## Tipos, campos e identidade

IDs internos UUID; instantes em `timestamptz`, com valores UTC e comparação no servidor. Fuso IANA do evento controla entrada, exibição e agrupamento de dias. Horário local ambíguo/inexistente deve receber erro compreensível, sem deslocamento silencioso. Textos de usuário são texto simples no MVP; não aceitar HTML arbitrário.

| Dado                             | Fonte e dono                                          | Persistência                                                                  |
| -------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------- |
| Identidade Google                | `provider=google` + identificador estável do provedor | Conta de autenticação, não e-mail como ID                                     |
| E-mail autenticado/verificado    | Google, controlado pelo provedor                      | Identidade privada, não editável no perfil                                    |
| Nome e foto iniciais             | Google no primeiro cadastro                           | Valores iniciais; posteriores logins não sobrescrevem escolhas do perfil      |
| Nome de exibição                 | Participante                                          | Perfil local, obrigatório após validação                                      |
| Foto, empresa, cargo, interesses | Participante                                          | Perfil local; opcionais                                                       |
| Compartilhamento de e-mail       | Participante/evento                                   | Preferência explícita inicialmente falsa                                      |
| Papel e empresa Sponsor          | Admin autorizado                                      | Vínculo de equipe; nunca campo editável do usuário/sessão recebido do cliente |

Limites iniciais de contrato: nome de pessoa/empresa, título de conteúdo e atividade até 160 caracteres; cargo/empresa de perfil até 120; descrição de conteúdo/empresa até 5.000; motivo público de cancelamento até 500; justificativa administrativa até 1.000, obrigatória e não vazia após trim. Interesses como texto opcional até 500, sem catálogo/tags extras no MVP. Aplicar os mesmos limites nos formulários e no servidor, com erros por campo. Ajustes após teste de conteúdo realista são refinamento técnico registrado, não truncamento silencioso.

## Modelo relacional mínimo

Nomes abaixo definem responsabilidades; geração exata das tabelas de autenticação depende da versão fixada do adaptador.

- **`installation_state`** — Campos e restrições essenciais: Linha singleton: ID da instalação, evento configurado, setup concluído e formato da configuração; não é cadastro de tenants.
- **`events`** — Campos e restrições essenciais: ID estável, slot singleton com valor fixo único, nome/datas de apresentação/fuso, `statistics_starts_at` e trava na primeira adesão, cor de origem/tokens aprovados, revisão publicada, `first_joined_at`, `timezone_locked_at`, `closed_at`, autor de encerramento e dias de retenção.
- **`auth_users`, `auth_accounts`** — Campos e restrições essenciais: Estrutura do Better Auth; unicidade de provedor + ID externo; sem fusão automática por coincidência de e-mail.
- **`dex_sessions`, `admin_sessions`** — Campos e restrições essenciais: Tabelas de sessão separadas por aplicação, mesma identidade local; expiração e revogação no servidor.
- **Verificações OAuth por app** — Campos e restrições essenciais: Estados/desafios temporários separados e descartáveis; não são convites de equipe.
- **`profiles`** — Campos e restrições essenciais: Perfil de participação único por usuário; nome de exibição e campos opcionais, foto privada; separado da identificação mínima da conta/equipe.
- **`participations`** — Campos e restrições essenciais: Evento + usuário únicos; primeira adesão, prazo da demo quando aplicável e preferência de e-mail.
- **`staff_memberships`** — Campos e restrições essenciais: Usuário/evento, papel, empresa Sponsor, concessão/revogação; no máximo um vínculo de equipe vigente por usuário/evento.
- **`staff_invitations`** — Campos e restrições essenciais: Destinatário Google autorizado por e-mail verificado, papel/empresa, digest do segredo, validade, revogação e consumo; segredo bruto somente no link entregue.
- **`terms_acceptances`** — Campos e restrições essenciais: Usuário, versão efetivamente apresentada e instante confirmado; tentativas reexecutadas não duplicam o mesmo aceite.
- **`companies`, `company_qr_codes`** — Campos e restrições essenciais: Ficha de trabalho, ficha publicada e versões-base, arquivamento, digest e um QR vigente; referências compostas impedem misturar eventos.
- **`visits`** — Campos e restrições essenciais: Participação/empresa/evento, instante original, estado válida/inválida/consolidada, referência de consolidação e histórico; índice único parcial para uma válida vigente por pessoa/empresa.
- **`connection_pairs`** — Campos e restrições essenciais: Par canônico de participações do evento; IDs em ordem estável, extremos diferentes, par único; relação ativa/removida separada da validade histórica das ocorrências.
- **`connection_occurrences`** — Campos e restrições essenciais: Par, confirmação, validade e correções; relação aponta a ocorrência que a sustenta; remoção normal não invalida o histórico.
- **`personal_qr_codes`** — Campos e restrições essenciais: Participação, digest, emissão/expiração/revogação e token cifrado temporário para recuperar código vigente; somente um código não revogado por participante; dados pessoais não entram no token.
- **Agenda** — Campos e restrições essenciais: Salas, trilhas, palestrantes, conteúdos, vínculos e versões/agendamentos conforme seção própria.
- **`media_objects`** — Campos e restrições essenciais: Chave aleatória, dono/recurso/evento, tipo/dimensões, estado e vínculos a rascunho/publicado; sem caminho escolhido pelo cliente.
- **`operation_receipts`** — Campos e restrições essenciais: Chave idempotente aleatória, ator/ação/recurso, versão-base e resultado mínimo; expira em 24h ou antes por exclusão/retenção, sem corpo do formulário.
- **Agregados e limpeza** — Campos e restrições essenciais: Totais preservados sem identidade; tarefas de exclusão de objetos temporárias e idempotentes, sem cópia permanente de usuário excluído.

Não criar tabelas de pontos, missões, sorteios, organizações ou planos para funcionalidades futuras. Reservar o papel Sponsor na autorização não implementa o módulo de missões.

## Unicidade, concorrência e resultado recuperável

Cada mutação protegida valida sessão, evento, titular/papel, recursos e estado no servidor. Revalidar no instante da gravação; a prévia de leitura não concede autorização futura. Unicidade é garantia do banco, não consulta prévia isolada na UI.

- Participação: criação e fixação da retenção e de `statistics_starts_at` na primeira adesão na mesma transação. Apagar participações não remove `first_joined_at`.
- Equipe: operações que alteram Admins serializam pela linha de estado administrativo do evento; contar substitutos vigentes antes de gravar. Convite pendente não conta. Encerrar e conceder/revogar vínculos usam a mesma ordem de bloqueio.
- Interações: bloquear a linha do evento de modo compatível entre gravações de interação; encerramento obtém bloqueio exclusivo. Depois do bloqueio, conferir novamente se está aberto. Assim uma ação efetivada antes do fechamento é preservada e nenhuma ação posterior é aceita.
- Visita: índice único parcial mais transação recupera visita válida existente em releitura/reenvio; após invalidação, nova ocorrência pode existir. Reversão não pode produzir duas visitas vigentes: preservar a válida existente e consolidar a original legítima quando necessário, conforme contrato de acesso. Consolidada também qualifica pelo instante original, sem duplicar pessoa/empresa. Invalidar a vigente promove a consolidada legítima mais antiga sob o mesmo bloqueio; sem legítima remanescente, nova leitura pode registrar visita.
- Conexão: par canônico evita duplicação por leitura invertida; bloqueio do par serializa criar/remover/invalidar/reverter. Relação ativa pode retornar o resultado existente; reconexão posterior à remoção cria nova ocorrência legítima, sem ponto no MVP.
- QR pessoal: renovação manual/automática revoga o anterior e insere novo sob o mesmo bloqueio da participação. Nova validade de 120 segundos, sem sobreposição; verificação de expiração na leitura e confirmação. Renovação automática perto do vencimento, sem polling quando a tela está fechada. Outras abas podem exibir código antigo; ele continua recusado e o titular pode recuperar o vigente.
- Correções: autoria, motivo e instante são metadados do registro afetado. Não criar event bus ou auditoria genérica de todo CRUD.

Para confirmações de conexão e outras mutações sem unicidade natural suficiente, usar recibo idempotente criado na mesma transação: mesma chave/ator/payload retorna resultado original, chave reutilizada para outro payload falha. Associar prévia à versão da relação e à versão do QR; um reenvio de confirmação anterior à remoção não pode reconectar. Nova leitura emite nova intenção válida, sem criar fila de solicitações. Recibos têm expiração e são removidos com os dados do ator, não são ledger permanente.

O instante da interação é obtido do relógio do servidor após as validações/bloqueios finais, não do início de uma transação que ficou aguardando. Tokens QR têm entropia criptográfica; guardar digest para verificação e cópia cifrada somente enquanto necessária para recuperar o código pessoal vigente (até expirar/revogar). QR de empresa pode manter cópia cifrada para reimpressão autorizada até substituição, sem divulgar chave no cliente ou logs.

Scanner só interpreta formatos/hosts/tipos de QR permitidos da instalação; não navega automaticamente para URLs arbitrárias nem busca o conteúdo de um link lido. Links institucionais aceitam protocolos permitidos, nunca `javascript:`/HTML arbitrário.

Resultado de mutação: `{outcome, resourceId, occurredAt, revision?}`; `outcome` diferencia `created`, `already_completed` e `updated`. Erros estáveis incluem `UNAUTHENTICATED`, `FORBIDDEN`, `EVENT_CLOSED`, `QR_EXPIRED`, `QR_REPLACED`, `VERSION_CONFLICT`, `VALIDATION_FAILED` e `TEMPORARILY_UNAVAILABLE`. Não retornar stack, SQL, credenciais ou existência de recurso privado a quem não pode consultá-lo. Resposta perdida leva à recuperação do próprio resultado, nunca sucesso presumido ou repetição cega de ação destrutiva.

## Autenticação e sessão — Q02

Duas instâncias configuradas do Better Auth: uma por app/origem. Compartilhar identidade/conta Google da instalação; mapear sessões e desafios para tabelas distintas e usar cookies host-only, HttpOnly, Secure em HTTPS, SameSite apropriado ao OAuth e nomes/prefixos por app. Nenhum `Domain` amplo para compartilhar cookie entre subdomínios. O servidor de cada app só aceita sua própria tabela de sessão. Não construir protocolo OAuth manual.

Prazo técnico inicial: sessão de até 7 dias desde emissão, sem renovação silenciosa indefinida; expiração da participação na demo e revogação antecipada prevalecem para acesso a dados de participante. Não habilitar cache de cookie que permita continuar operando depois de revogar. Confirmar configurações reais na versão adotada; não assumir comportamento padrão.

Na demo, aplicar a política de acesso 18+ aceita em 29/11/2026: declaração de maioridade desmarcada, separada dos termos, exigida antes do Google na intenção `participar`. Correlacionar a manifestação/versionamento com a intenção temporária; após autenticação bem-sucedida, registrar o fato declarado, sem idade exata/documento e sob a retenção da conta. Não inferir idade do Google nem transformar a regra da demo em requisito global do produto. É especificação documental, não implementação ou comprovação etária.

Fluxo de participação na Dex:

1. Apresentar efeito da adesão, versão dos termos, política de privacidade e checkbox desmarcado; iniciar Google somente com manifestação válida.
2. Guardar intenção temporária protegida no servidor, vinculada ao fluxo; destino de retorno em allowlist interna. Estado expira em 10 minutos e é consumido uma vez, sem persistir dados do formulário em URL/log.
3. Verificar callback/identidade Google e correlacionar a manifestação com a versão realmente apresentada. Troca da versão durante login não pode aceitar a nova automaticamente: explicar e retornar à entrada para sua apresentação/novo fluxo.
4. Validar nome; completar apenas o campo obrigatório se vier ausente. Criar/recuperar participação enquanto aberto e gravar aceite autenticado de forma coerente, sem outra confirmação de adesão. Atualização de termos não derruba sessão existente; fluxo interativo seguinte exige a versão vigente.
5. Retomar destino permitido; autenticado sem participação não pode operar como participante. Conta de equipe pode continuar no Admin sem criar participação; evento encerrado não permite nova adesão.

Exceção de manutenção de conta na Dex: intenção `gerir_conta` na mesma autenticação Google, distinta de `participar`, protegida no servidor e consumida uma vez. Resolver identidade local existente sem criar conta/participação, preencher perfil ou estender retenção. Não exigir aceite de termos de participação ou declaração 18+, nem criar esses registros na manutenção. Sessão Dex sem participação autorizada só libera rotas/operações de conta; participação vigente é verificada independentemente da intenção que originou a sessão; uma conta apagada recebe resultado de ausência sem recriação. Link no Admin abre essa rota, mas exige sessão Dex ou seu próprio OAuth, sem transferência de sessão entre hosts. Exclusão segue a proteção do último Admin e funciona após encerramento/sem participação. A intenção não é parâmetro de papel e não pode virar adesão por alteração do retorno.

Não pedir senha, acesso ao Gmail/contatos ou permissões Google fora da identidade básica. Não vincular nova identidade a conta existente somente por e-mail igual. Registrar tokens apenas onde o adaptador realmente precisar e proteger seu armazenamento; não colocá-los no perfil, resposta pública ou logs.

Logout remove a sessão da aplicação atual e limpa seus dados privados na UI. Todas as abas dessa sessão devem refletir a saída; novas chamadas rejeitadas pelo servidor. Excluir a conta revoga sessões dos dois apps/dispositivos, QRs, identidade local e dados exclusivos conforme retenção, respeitando último Admin. Sessão Admin válida não substitui vínculo de equipe vigente, e sessão Dex válida não substitui participação autorizada.

Referências: [schema/modelos Better Auth](https://better-auth.com/docs/concepts/database), [sessões](https://better-auth.com/docs/concepts/session-management) e [cookies](https://better-auth.com/docs/concepts/cookies). Isolamento por app com adaptador compartilhado é critério de integração a provar antes de publicar.

## Convites: concorrência e limpeza

Aplicar o [contrato de ingresso](../product/access-and-participation.md#convite-e-vínculo-já-existente): convite não altera vínculo vigente. Usar unicidade de destinatário para pendentes e serializar geração, reemissão, consumo e concessão; verificar novamente identidade/papel/empresa e estado do evento na efetivação. Convites já vencidos devem ser tratados como terminais antes de testar pendência, mesmo com tarefa atrasada. E-mail verificado resolve o destinatário convidado; provider/ID estável continua sendo a identidade da conta.

Registrar instante/estado terminal sem renovar `expires_at`. A limpeza apaga os dados exclusivos de convites terminais, inclusive destinatário nunca cadastrado, sem apagar a concessão já aceita. Consumo e metadados de concessão são confirmados na mesma transação. Não preservar tabela de correspondência com convites limpos para reconhecer futuros cadastros. Exclusão integral resolve/revoga convites recebidos/emitidos antes de remover a identidade; perda da capacidade do convidante não autoriza concessão por link pendente. Chamadas com token eliminado são rejeitadas, nunca interpretadas como novo convite.

## Headers, origens e superfície pública

Mutações por cookies verificam origem/CSRF pelo mecanismo compatível do framework/autenticador; autorizar no servidor mesmo quando a UI oculta a ação. CORS sem wildcard com credenciais e sem tratar Origin como prova de papel; os dois apps usam suas próprias origens autorizadas, sem endpoints internos abertos por conveniência.

Definir CSP compatível com os scripts gerados pelo Next.js, recursos locais e prévia de imagem, sem liberar scripts arbitrários ou afirmar funcionamento sem testar. Impedir embedding não autorizado, usar `nosniff` e política de referência que não divulgue tokens de QR/convite a destinos externos. HSTS somente após HTTPS real, sem ativar preload/`includeSubDomains` em domínio amplo não auditado. Camera somente na origem/superfície que precisa do scanner. Configurar erros e modo de produção sem stack/segredos, preservando ID técnico de suporte.

Páginas privadas e respostas de sessão/perfil/contato são `no-store` e não indexáveis; sitemap só inclui rotas públicas realmente existentes, sem IDs de participante, QR, convites ou rascunhos. Robots/metadados não substituem autenticação. Não incluir script de analytics ou cookie opcional por consequência de deploy Vercel; eventual inclusão futura exige revisão própria.

## Agenda, revisão e cache — Q09

- Salas/trilhas independentes; conteúdos e palestrantes preparados antes do agendamento quando aplicável. Persistir blocos de edição com rótulo e intervalo; cada item mantém ID estável e início/fim próprios. Bloco organiza, não impõe igualdade de duração.
- Persistir revisão de trabalho e revisões publicadas imutáveis com snapshot dos campos exibidos, incluindo nomes de salas, trilhas e palestrantes. Editar o cadastro não altera uma revisão pública por referência mutável.
- Cada salvamento envia a versão-base do rascunho; divergência retorna conflito sem sobrescrever os dados locais. Admin/Editor recarregam ou reconciliam, sem last-write-wins silencioso.
- Publicar obtém bloqueio da agenda, verifica revisão-base, referências e o conjunto final e troca `published_revision_id` na mesma transação. Fixa o fuso na primeira publicação bem-sucedida.
- Conflitos: intervalos semiabertos `[início, fim)`; término às 10h não conflita com início às 10h. Agendamentos cancelados não ocupam sala/palestrante. Trilha igual não é disputa. Sala/palestrante são comparados entre todos os itens ativos da versão final, inclusive conteúdo com vários palestrantes.
- Cancelamento preserva item/horário com indicação e motivo público opcional; não apaga conteúdo. Rascunho pode conter conflito de alocação, mas não aceita payload malformado ou referências inválidas. Publicação rejeitada mantém revisão anterior.
- Reabrir/recarregar/atualizar manualmente faz nova consulta ao servidor. Começar sem cache compartilhado persistente da resposta de agenda; uma requisição lê o ponteiro e os dados da mesma revisão. A tela mantém o snapshot anterior em falha, identificado como anterior. Sem polling, websocket ou fila offline.

## Empresas, revisões e descarte de conteúdo

Empresas têm uma ficha de trabalho versionada e um ponteiro para a ficha publicada; publicar exige Admin, versão-base corrente, empresa não arquivada e validação de todos os campos/imagens. Trocar ficha e referências na mesma transação. Editor só salva trabalho. QR pertence à empresa, permanece entre publicações e não é gerenciado pelo Editor. Arquivamento invalida a disponibilidade pública e visitas imediatamente, sem depender da limpeza física. Não há desarquivamento ou rollback de conteúdo pelo painel no MVP.

Agenda e empresas expõem somente a revisão publicada vigente. Revisões substituídas tornam-se internas imediatamente, sem rotas públicas por ID e sem acesso anônimo a arquivos exclusivos delas. Snapshots substituídos têm janela de diagnóstico técnico restrito de 7 dias desde a substituição, sem nova tela de histórico, API de navegação ou restauração de versão. No vencimento, negar consulta de diagnóstico e tornar snapshot/referências elegíveis para remoção; a próxima tarefa diária efetiva a limpeza. Não prometer remoção física no instante do vencimento. Atraso/falha gera pendência operacional e retentativa, sem estender autorização de consulta. Essa retenção não expira a revisão vigente ou o rascunho salvo, nem apaga entidades estáveis e registros de correção obrigatórios. Se a última revisão não foi substituída, continua vigente; uma agenda vazia é uma nova publicação, não remoção de travas.

Arquivo institucional é público apenas se referenciado por revisão vigente de recurso disponível. Referência somente em snapshot antigo conserva bytes privados durante sua janela, sem continuar autorizando entrega pública; vencida a janela, a referência pendente de limpeza não autoriza leitura nem conservação por finalidade de diagnóstico. Após descartar snapshots, apagar objetos sem referência de trabalho/vigente/histórica ainda permitida, tolerando falhas e concorrência com publicação. Revalidar referências antes de excluir; não remover arquivo compartilhado ainda vigente. Objetos nunca vinculados continuam com elegibilidade de 24h. Cópias de segurança seguem prazo próprio e restauração reaplica descarte e autorização, sem republicar revisões antigas.

O marco estatístico é armazenado separadamente das datas públicas e fixado na primeira adesão, junto à retenção. Edição posterior da programação não o recalcula. Publicações e relatórios usam explicitamente seus próprios campos; a agregação usa somente a janela estatística fixada e o encerramento efetivo.

## Arquivos — Q12

Contrato inicial: JPEG/PNG/WebP estáticos, até 2 MB de entrada, máximo de 4.096 pixels por lado e 16 milhões de pixels decodificados. O servidor confere tipo real, decodificação, dimensões e quantidade de quadros; rejeita arquivo corrompido, animado, SVG, GIF, HEIC e outros formatos fora do contrato com orientação para converter/selecionar outro. Nunca confiar em extensão, `Content-Type` do navegador ou arquivo que só passou por prévia local.

Orientar pela informação EXIF antes de removê-la. Fotos: enquadramento central com prévia correspondente, derivado de até 512×512 sem ampliar imagem pequena. Logos: manter proporções/desenho completo em até 1.024 pixels no maior lado, transparência preservada. Processar com Sharp, gerar formato web estático adequado e eliminar metadados; sem editor/zoom nem cópia permanente do original. Prévia não significa que o servidor aceitou ou publicou.

- Endpoint autenticado no próprio app, limite do corpo antes de ler/processar e autorização por recurso; arquivo de 2 MB evita exigir upload multipart de grande porte no MVP. Limitar CPU/memória/concurso e não processar bytes ilimitados.
- Objetos em bucket privado com chaves aleatórias; metadados e referência autorizada no PostgreSQL. Entrega privada por endpoint que revalida sessão/relação/preferência/retencão, sem cache público. Não entregar URL assinada duradoura que continue exibindo foto privada após perda do vínculo.
- Conteúdo institucional só é entregue anonimamente se estiver referenciado pela versão publicada vigente de recurso disponível. Rascunhos não podem ser acessados apenas por conhecer a chave do objeto.
- Primeiro gravar objeto validado, depois trocar referência sob controle de versão. Manter anterior em falha/cancelamento. Remover anterior somente quando nenhuma referência permitida continuar usando-o, inclusive snapshot substituído ainda dentro da janela de retenção privada.
- Objetos pendentes sem vínculo expiram em 24 horas e entram em limpeza reexecutável. Exclusão pessoal marca perda de acesso no banco imediatamente e enfileira exclusão privada; falha de objeto não gera confirmação falsa de remoção concluída.
- Foto Google inicial passa por busca controlada de origem Google permitida e limites/validação, sem aceitar URL externa arbitrária do usuário, seguir redirects irrestritos ou acessar rede interna. Falha de foto opcional mantém iniciais e não bloqueia adesão.

[Sharp](https://sharp.pixelplumbing.com/api-output/) documenta as transformações; buckets e entrega precisam de teste real no [Supabase Storage](https://supabase.com/docs/guides/storage/buckets/fundamentals).

## Vencimento e conclusão física da limpeza

Distinguir três marcos, usados também pelas tarefas de conta, participação, convites, recibos e objetos: **vencimento de acesso/finalidade**, **elegibilidade de remoção** e **conclusão física confirmada**. No vencimento, o servidor bloqueia a finalidade/acesso expirados independentemente do job. A limpeza diária processa elegíveis na próxima execução e retenta falhas; seu atraso nunca renova direito de uso. Registro pendente só admite processamento técnico mínimo para eliminar/reconciliar, não uso de produto ou diagnóstico além da janela.

Prazos de 24h/7 dias indicados para elegibilidade/janelas não são promessa de remoção física naquele segundo. Verificar filas/lotes, registrar atraso sem copiar dados pessoais e tratar falhas antes de anunciar conclusão. Backups/manifestos e suporte têm políticas próprias no plano operacional; limites máximos declarados para cópias devem ser comprovados pelo destino/configuração, sem converter uma limpeza atrasada em ampliação silenciosa da política.

## Exclusão e agregação — Q13

Conta autenticada sem participação/equipe em toda sua história: candidata à limpeza 24 horas após criação, sem prorrogação por login. Conferir histórico/vínculos sob bloqueio compartilhado com adesão/concessão; não confundir com ex-membro de equipe. Preservar marcos do setup e não creditar métricas pela criação/exclusão. Regra responsável no contrato de acesso; não há implementação nesta etapa.

Separar remoção de relação, invalidação, revogação de equipe e exclusão de conta: só a última remove identidade local. Os prazos já aprovados continuam no contrato de acesso.

### Matriz de escopo da conta e da participação

- **Exclusão integral da conta** — Identidade e perfil: Remover identidade local/provedor, perfil e campos pessoais; último Admin bloqueado; Sessões e QR: Revogar Dex/Admin em todos os dispositivos e todos os QRs pessoais; Aceites, vínculos e arquivos: Remover vínculos pessoais, manifestações/aceites e arquivos exclusivos; preservar conteúdo institucional, autoria sem identidade e somente agregados permitidos.
- **Limpeza da participação com equipe vigente** — Identidade e perfil: Preservar identidade mínima necessária a Google/Admin: ID estável do provedor, e-mail verificado e nome de identificação da conta; remover perfil de participação, empresa/cargo/interesses, preferência de e-mail, foto de participante e cópias equivalentes que o autenticador tenha guardado; Sessões e QR: Revogar sessões Dex e QRs pessoais; preservar sessões Admin sujeitas a prazo e vínculo, sem acesso a participação por essa preservação; Aceites, vínculos e arquivos: Remover participação, conexões, visitas individuais e manifestações/aceites da entrada participante; preservar equipe e registros administrativos necessários sob sua política, nunca o perfil do participante.
- **Revogação de equipe** — Identidade e perfil: Preservar conta/perfil enquanto outra política autorizar; ex-equipe sem participação segue retenção própria; Sessões e QR: Invalidar capacidade administrativa imediatamente; revogar sessões Admin, preservando sessões Dex e QR de participação ainda autorizada; Aceites, vínculos e arquivos: Marcar vínculo revogado e preservar histórico mínimo até retenção aplicável; não remover participação, aceites ou foto pessoal por efeito da revogação.

Sem equipe vigente, o vencimento da participação elimina também a conta local conforme a política do evento/demo. Identificação mínima de equipe não é um segundo perfil editável nem cópia de contato para networking: novos logins não repovoam o perfil participante limpo. Perfil `profiles` é de participação; campos mínimos de autenticação ficam no modelo de conta. Não preservar avatar do Google por conveniência administrativa quando sua cópia era a foto de participação. Aceites/declaração de entrada de participante não são evidência eterna de equipe; ao limpar participação, removê-los com esse escopo. Login administrativo continua sem exigir adesão.

Nova participação do mantenedor na demo, após limpeza e enquanto aberto, exige entrada normal e manifestações vigentes, novo perfil e novo prazo; preservação da identidade administrativa não recupera histórico ou preferências anteriores. Exclusão integral e limpeza parcial têm planos distintos, não um cascade indiscriminado. A transferência para agregados considera todas as ocorrências legítimas (incluindo consolidadas) sem duplicar pessoa/empresa.

Plano transacional de exclusão:

1. Revalidar titularidade, vínculos, prazo/motivo e proteção do último Admin; bloquear a conta/participação e operações concorrentes relevantes. Conta com vínculo vigente não entra na exclusão automática de conta por retenção da participação.
2. Calcular a contribuição válida de quem será excluído na janela do evento: efetivo, visitou alguma empresa e contribuição única por empresa com ocorrência legítima (vigente ou consolidada) na janela. Transferir somente esses totais para contadores agregados sem ID, hash de identidade ou correspondência com a pessoa.
3. Para a outra ponta de conexão legítima, preservar sua própria qualificação sem guardar identidade/foto/contato da pessoa excluída. Usar créditos/counters históricos do participante remanescente, sem referência ao par apagado ou cópia do perfil excluído. Não criar uma nova ação; correção individual de um registro já apagado deixa de ser possível, como na política existente.
4. Remover relações, registros pessoais, aceite, perfil e sessões conforme escopo; anular referências de autoria com apresentação “conta removida” quando o registro institucional precisar permanecer, sem copiar dados pessoais para o motivo/histórico.
5. Agendar objetos exclusivos para limpeza com identificadores de objeto temporários, sem tombstone permanente da identidade. Reexecução não pode transferir contribuição novamente: transferência e remoção dos registros individuais devem confirmar juntas no banco.

Relatório = contribuição agregada preservada + contribuição das participações individuais ainda retidas. Não somar por empresa para calcular pessoas que visitaram alguma empresa. A limpeza de uma participação de quem ainda é Admin não preserva ID de participante oculto nos agregados. Novo cadastro não pode ser deduplicado contra os contadores sem identidade.

A implementação exige testes de conexões entre duas pessoas que expiram juntas, exclusões em sequência, pessoa com várias ações, invalidação antes da limpeza, retorno após limpeza e falha parcial de arquivos. A ausência de mapeamento impede prometer correção/deduplicação individual depois da eliminação; não inventar identificador permanente para contornar isso.

## Evidência necessária antes de concluir

| Contrato     | Evidência mínima                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------ |
| Persistência | Banco sintético com migrações, unicidade e concorrência reais, não só mocks do ORM               |
| Sessão       | Dois apps/origens, login Google de teste e logout/revogação sem afetar indevidamente o outro app |
| Agenda       | Dois editores, conflito de revisão, publicação conjunta, cancelamento/substituição e fuso fixado |
| Interações   | Reenvio, confirmação após troca/expiração de QR e encerramento concorrente                       |
| Arquivos     | Payload inválido, limite, rascunho versus público, perda de autorização e falhas de limpeza      |
| Exclusão     | Agregados sem identidade preservados uma vez, sem vazar dados excluídos à outra ponta            |

Nenhuma dessas evidências foi produzida nesta fase documental.
