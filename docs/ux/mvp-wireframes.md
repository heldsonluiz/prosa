# Wireframes e estados do MVP

## Estado

Proposta concreta de UX derivada de B1, preparada em 29/11/2026. Wireframes textuais e contratos de interação, não protótipos navegáveis nem resultados de teste com pessoas. A [direção de experiência](mvp-wireframes.md) registra escolhas aceitas; os tokens abaixo são ponto inicial de implementação a medir em telas reais.

Evento sintético de trabalho: **Encontro Prosa Tech**, uma edição com duas salas e duas trilhas independentes. Conteúdo, empresas e pessoas são fictícios. Datas e ambiente serão configurados na instalação; não usar data/identidade/credenciais do DevFest como constante.

## Acesso de conta sem inscrição

Link “Conta e privacidade” na entrada da Dex e no Admin abre a rota da Dex. Texto: “Gerencie sua conta sem entrar como participante do evento.” Exigir sessão Dex ou Google próprio com intenção de manutenção, aviso de privacidade sem novos aceites de participação ou declaração 18+ e retorno interno permitido. Exibir situação da conta e ação “Excluir minha conta”, com confirmação das consequências; último Admin recebe explicação e orientação para conceder acesso a outro Admin antes de excluir. Não exigir perfil/adesão. Conta já apagada informa ausência de cadastro sem recriação. Recusar novos termos ou não declarar maioridade não impede autenticar para manutenção/exclusão. Falha não anuncia exclusão e não transforma o acesso em participação.

## Direção e navegação

Tema claro único, uma família sem serifa e cor principal editável com variantes acessíveis; Dex confortável e Admin moderadamente compacto, sem seletor de densidade. Layout por tarefa, sem impor 430px ao Admin. Priorizar orientação, leitura, foco e resultado; não criar home obrigatória, gamificação ausente ou KPIs decorativos.

Dex: **Agenda | Empresas ou Missões | Ler QR | Conexões | Mais**. Organizador escolhe a segunda posição para todos; não muda automaticamente por ativar módulo. Alternativa não destacada fica em Mais quando implementada/habilitada. Meu QR no cabeçalho abre só ao toque para participante autorizado, sem câmera. Mais contém perfil, ajuda, termos/privacidade e módulos disponíveis. Scanner/detalhes preservam origem/posição e devolvem foco. Admin organiza preparação/operação/resultados, com navegação desktop e menu mobile acessível; não replica o menu Site/Pokédex legado.

Cores: normal ≥4,5:1, texto grande ≥3:1, controles/indicadores aplicáveis ≥3:1, foco perceptível e estado não só por cor. Prévia mostra variantes reais; servidor bloqueia tema inválido e mantém anterior em falha. Testar todos os estados. Preferências do guia base valem como direção, sem sobrepor a finalidade da tarefa; kits externos só quando melhoram o fluxo e respeitam redução de movimento.

Edição Admin: salvar rascunho manual; avisar perda ao sair com alterações e permitir continuar/descartar. Preservar valores/foco após erro, sem autosave ou promessa de recuperação após fechamento inesperado. Publicar é ação distinta; Editor não publica. Imagem tem prévia fiel e cancelar sem substituir vigente; sem editor de posição/zoom.

## Fundação visual

- Source Sans 3 servida pela aplicação; fallback sans-serif legível. Pesos iniciais 400, 600 e 700, carregando somente arquivos necessários com licença preservada.
- Dex: corpo 16 px/24 px; título principal 24 px/32 px; secundário 20 px/28 px. Texto auxiliar 14 px/20 px. Containers fluidos e conteúdo curto; foco em toque, sem transformar todas as telas do Admin em cartões estreitos.
- Admin: corpo 16 px; tabelas podem usar 14 px/20 px sem diminuir controles interativos. Título principal 28 px/36 px em desktop, adaptado ao celular. Hierarquia sem título composto só por cor/peso.
- Espaçamento base 4 px, com passos 8/12/16/24/32; alvo de toque de pelo menos 44×44 px como padrão do projeto. Densidade não é seletor do usuário.
- Mobile: margens 16 px, uma coluna e navegação inferior com safe area; detalhes e câmera retomam origem. Admin usa barra lateral em desktop e menu recolhível com gestão de foco no celular.
- Validar cores por pares reais de fundo/texto/ícone, inclusive interação, conforme critérios de contraste já documentados. Derivar variantes da cor de origem, ajustar texto/foco e bloquear configuração incompatível. Nunca declarar aprovação por aparência visual ou por existir variável `primary`.
- Movimento curto e funcional, respeitando preferência de redução; nenhuma animação contínua, confete ou gamificação inexistente como requisito do MVP.

## Jornada 1 — entrada e perfil

```text
Agenda                         [Entrar]
Encontro Prosa Tech · demonstração

Consulte a programação sem criar conta.
Para conectar e registrar visitas, entre com Google.
Ao entrar, sua participação será criada enquanto o evento estiver aberto.
Na demo, os dados do cadastro expiram 7 dias após a adesão.

[ ] Declaro ter 18 anos ou mais (requisito desta demonstração)
[ ] Li e aceito os Termos de Uso
[Termos]  [Privacidade]
[Continuar com Google]
```

Na demo, as declarações de maioridade e aceite dos termos começam desmarcadas e são separadas; ambas são necessárias para continuar com Google na intenção de participação; a manutenção de conta não exige essas manifestações. Não pedir documento/data de nascimento nem anunciar idade verificada. A consulta pública continua aberta. O checkbox de termos começa desmarcado. Link não marca a caixa nem inicia login. Política de privacidade não vira checkbox de consentimento genérico; compartilhar e-mail continua desativado até ação própria no perfil. Termos novos exigem aceite na próxima entrada interativa, sem interromper sessão em andamento. Autenticação cancelada volta ao destino sem sucesso falso. Nome Google ausente abre correção só do campo obrigatório, sem carrossel ou segundo botão de adesão.

```text
Meu perfil
Nome de exibição* [Ana Exemplo           ]
Foto              [Prévia] [Escolher outra] [Remover]
Empresa           [                      ]
Cargo             [                      ]
Interesses        [                      ]
Compartilhar meu e-mail com minhas conexões [desativado]
[Salvar alterações]
[Excluir minha conta]
```

O e-mail de autenticação pode ser identificado como vindo do Google, sem input editável e sem exibi-lo a outros por consequência. Explicar alcance global da preferência antes de ativar e limitação das cópias externas. Exclusão exige confirmação de titularidade/consequências e proteção do último Admin; não confundir com sair. Não apagar campos após erro de validação/rede.

A configuração apresenta o início usado nas métricas antes da primeira adesão. Depois de fixado, mostrar esse marco sem edição, distinguindo-o das datas públicas da programação; ver [regra responsável](../product/access-and-participation.md#marco-estatístico-e-datas-de-apresentação--refinamento-aprovado-em-30112026).

## Jornada 2 — agenda

```text
Encontro Prosa Tech             [Meu QR]
Agenda · horário de Brasília
[Dia 1] [Dia 2, se existir]   [Atualizar]

09h–10h
09h00  Abertura                 Auditório
09h20  Interfaces acessíveis    Sala Sol · Produto

10h–11h
10h00  APIs na prática          Sala Lua · Engenharia
10h00  Oficina de testes        CANCELADA
       Motivo público, quando informado

[Agenda] [Empresas] [Ler QR] [Conexões] [Mais]
```

Dias são navegação temporal, sem busca/filtros da agenda. Sala e trilha não são a mesma coisa. Detalhe mostra horário, local, palestrantes e descrição publicados; retorno mantém posição. Cancelamento usa texto/ícone, não só cor; pode coexistir com substituta no mesmo horário. Nenhuma inscrição/favorito é acrescentada por consequência.

| Estado             | Conteúdo e ação                                                                   |
| ------------------ | --------------------------------------------------------------------------------- |
| Sem publicação     | “A programação ainda não foi publicada.” Sem dados de rascunho                    |
| Publicada vazia    | “Não há atividades publicadas para este dia.” Permitir outro dia quando existir   |
| Primeira carga     | Estrutura de carregamento com anúncio acessível, sem botões falsamente ativos     |
| Atualização falhou | Manter versão carregada e informar “Não foi possível atualizar”; tentar novamente |
| Evento encerrado   | Conteúdo público permanece; informar estado sem esconder agenda                   |

## Admin correspondente — agenda

```text
Programação                  [Salvar rascunho] [Revisar publicação]
Revisão de trabalho 8 · publicada 5
Conteúdos | Palestrantes | Salas | Trilhas

Bloco 09h–10h [Adicionar apresentação] [Adicionar atividade geral]
09h00–09h30 | Abertura | Sala Sol | ... [Editar]
09h15–10h00 | Oficina  | Sala Sol | ... [Editar]

Conflito: Sala Sol, 09h15–09h30
Abertura (09h00–09h30) × Oficina (09h15–10h00)
Rascunho pode ser salvo; publicação bloqueada até corrigir.
```

Editor vê salvamento, mas não publicação. Publicar abre resumo das mudanças; confirma o conjunto final ou mantém anterior em falha. Alteração concorrente informa versão desatualizada sem apagar valores. Cancelar atividade é alteração de rascunho e publicação; antes de publicar não libera a sala publicamente. Aviso de saída com alterações não salvas oferece continuar editando/descartar; sem autosave escondido.

## Jornada 3 — empresas e visita

Catálogo sem busca textual: lista de nomes, logo opcional e localização. Ficha contém nome obrigatório e descrição/site/localização quando cadastrados, sem contatos ou dados de visitantes. Logos completos, sem corte.

```text
Ler QR                             [Cancelar]
[Abrir câmera / orientação de permissão]

Visita à empresa
Empresa Ipê · Estande 04
[Resultado confirmado: visita registrada]
[Voltar à empresa] [Ler outro QR]
```

A leitura válida do QR de empresa registra visita conforme contrato, sem etapa de confirmação de conexão pessoal. Enquanto válida, releitura mostra “Você já registrou esta visita”, sem novo efeito. Não apresentar visita como prova de presença ou consentimento comercial. A câmera só abre por ação explícita, é liberada ao sair e pede nova ação para ler outro código; não disparar várias gravações por frames repetidos.

Câmera negada: instrução curta para liberar permissão e ação de voltar. Sem câmera compatível: explicar a limitação, sem acrescentar entrada manual de tokens não aprovada. Resposta perdida: consultar o resultado da própria visita antes de sugerir repetir. Código de empresa substituído: pedir leitura do QR vigente.

Admin de empresa: salvar rascunho preserva a ficha pública; publicar abre resumo de campos/logo e confirma a empresa individual, sem trocar QR. Editor não vê publicação, geração de QR ou arquivamento. Conflito mantém campos; arquivar avisa retirada imediata sem restauração pelo painel. Excluir apenas sem referências. Resultados exclusivos de Admin: totais autorizados e lista por empresa com nome/data/hora, busca e paginação, sem exportação/e-mail.

## Jornada 4 — conexões

```text
Conectar com Ana Exemplo
[Foto opcional / iniciais]
Ao confirmar, a conexão será criada para vocês dois.
O e-mail só aparece conforme a escolha de cada pessoa.
[Cancelar] [Conectar]
```

Resumo tem somente nome e foto, sem e-mail, empresa ou cargo. Quem lê confirma; a outra pessoa não recebe solicitação. Se o código for renovado/expirar antes da confirmação, mensagem explica a necessidade de ler novamente; sem relação criada. Confirmada, abrir resultado claro e acesso à própria lista.

```text
Conexões                        [Meu QR]
[Buscar por nome ou empresa      ]
Ana Exemplo · Empresa Ipê   [Abrir]

Detalhe autorizado
Nome · foto opcional
Empresa, cargo e interesses preenchidos (opcionais)
E-mail: apenas se a pessoa optou por compartilhar
[Remover conexão]
```

Vazio inicial difere de busca sem resultado. Remoção tem confirmação, explica que vale para ambos e retira o acesso ao contato; não indica perda de pontos nem banimento. Reconexão requer novo QR válido e evento aberto.

Meu QR abre por botão do cabeçalho, sem câmera ou criação de interação. Mostra prazo restante estimado, renovação e “Gerar novo QR”; o servidor continua sendo autoridade. Uma falha de renovação não deve deixar código antigo marcado como válido. Outra aba/dispositivo pode substituir o código; ação recupera o vigente. Fechar devolve foco e não revoga o código por si só.

Ao preencher o perfil, informar que foto, empresa, cargo e interesses serão visíveis às conexões atuais/autorizadas; o e-mail mantém sua preferência separada. Não expor esses campos adicionais na prévia de QR.

Correções administrativas exibem instante original, justificativa e sequência contextual. Se houver visita válida posterior, explicar a consolidação sem segundo visitante. Em conexão, identificar a ocorrência corrigida e seu efeito sobre a relação atual; reversão nunca oferece reconexão automática. Regras no [contrato de correções](../product/access-and-participation.md#correção-com-ocorrências-posteriores--refinamento-aprovado-em-30112026).

## Mais, privacidade e equipe

Mais reúne perfil, ajuda por e-mail, termos, privacidade e somente recursos implementados. Missões não aparece enquanto inexistente. Nenhum contador de XP, resgate, ranking ou tela de onboarding obrigatório acompanha os wireframes do MVP.

Admin: início operacional com configuração/agenda/empresas/equipe/resultados permitidos, sem KPIs decorativos ou diretório de contatos. Convite pede e-mail, papel e empresa quando Sponsor estiver disponível; gerar link/copiar não equivale a enviar e-mail. Destinatário já da equipe recebe orientação para gestão do vínculo, sem troca de papel por convite. Se houver pendente, orientar reemissão ou revogação. Convite terminal deixa de expor dados e entra na limpeza, sem nova tela de histórico. Editor não vê convite/publicação. Admin permanece o único papel de equipe depois de encerrar; perder vínculo não anuncia exclusão da conta Google ou bloqueio da própria participação.

Encerrar evento mostra consequências aceitas, incluindo irreversibilidade, bloqueio de novas participações/interações, revogação de Editor/Sponsor e invalidação dos seus convites. Confirmação exige ação deliberada e aguarda resultado do servidor. Falha não anuncia encerramento; resposta perdida consulta estado existente.

Participação do Admin pode expirar sem encerrar sua administração: explicar remoção de networking/foto/aceites de participação e sessões Dex, preservando só identificação mínima/equipe e Admin autorizado. Novo ingresso na demo começa outro ciclo, sem restaurar campos. Não oferecer navegação/rollback de revisões antigas; arquivos exclusivos de revisão substituída perdem acesso público imediatamente.

## Mensagens e foco transversais

| Situação            | Mensagem orientadora / recuperação                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------ |
| Campo inválido      | Erro junto ao campo e resumo com foco no primeiro erro; valores preservados                      |
| Sessão expirada     | Explicar e retomar destino permitido após login; não repetir mutação automaticamente             |
| Sem autorização     | Explicar acesso indisponível sem mostrar dados do recurso                                        |
| Código substituído  | “Este QR foi substituído. Peça para mostrar o código atual e leia novamente.”                    |
| Evento encerrado    | Informar limite de ação e permitir consultas/privacidade autorizadas                             |
| Resultado incerto   | “Não foi possível confirmar o resultado. Vamos verificar antes de tentar novamente.”             |
| Imagem inválida     | Informar tipos/tamanho/dimensões permitidos, manter imagem atual                                 |
| Exclusão incompleta | Explicar que a solicitação está em tratamento; não apresentar remoção física concluída se falhou |

Regiões de anúncio sem roubar foco em toda renovação do QR, skeleton ou contador. Diálogos prendem/devolvem foco corretamente, Escape/cancelar quando aplicável e foco visível. Testar toque, teclado, leitor de tela, zoom/texto ampliado, 320/390/768/1440 px, teclado virtual, safe areas, movimento reduzido e conteúdo longo. Teste automatizado complementa verificação manual, não substitui observação em dispositivo/câmera real.

## Estados globais e critérios da interface

404 da Dex/Admin com mensagem clara e retorno ao destino permitido; não revelar nomes de recursos privados por diferença entre erro e ausência. Erro inesperado mostra recuperação e identificador de suporte, sem stack. Falha isolada de uma lista não exige substituir toda a aplicação por tela vazia. Carregamento mantém navegação/contexto quando possível, sem espera artificial.

Títulos e descrições próprios por rota; páginas públicas usam metadados institucionais aprovados, nunca nome/contato de participante como preview de link. Rotas privadas não entram em sitemap/indexação e usam resposta/cache privados. Favicon e prévia pública pertencem à identidade Prosa/instalação; assets precisam de procedência. Não adicionar landing page, formulário de contato, Analytics, rastreadores ou página de obrigado por copiar o checklist geral.

Tokens iniciais: fundo branco/neutro claro, texto escuro e borda neutra; `primary`, `onPrimary`, link, ring e estados semânticos separados. A cor de origem permanece editável, mas aplicação usa variantes derivadas e verificadas: testar texto/fundo, indicador/adjacências e todos os estados. Ajustar luminância e cor do texto preservando a intenção da cor quando possível; se não conseguir gerar conjunto válido, rejeitar sem trocar o tema anterior. Mostrar na prévia a origem e as variantes de botão/link/foco. O algoritmo final precisa ser determinístico e testado; não aceitar CSS arbitrário nem validar apenas o hex de origem. As proporções e medidas de contraste seguem a direção de UX.

## Revisão antes de implementar cada jornada

Conferir wireframe, estados de erro/vazio/carregamento, contrato de acesso e teste correspondente. Registrar diferenças na própria entrega. Os wireframes não demonstram validação com usuários e não substituem a verificação visual da fonte/contraste em componentes renderizados.

## Avaliação e aceite

Público inicial: comunidades/eventos de tecnologia. Avaliação inicial aceita por demo pública e feedback espontâneo, sem rodada guiada/piloto obrigatório. Ajuda: mailto e endereço copiável, sem backend/formulário, anexos automáticos ou clique tratado como mensagem enviada. Admin só mantenedor; visitantes não validam gestão por ausência de relato. A retenção de suporte está em operação.

Hipóteses: compreender evento/login e perfil opcional; encontrar agenda/local sem perder posição; entender conexão bilateral/e-mail; reconhecer visita/releitura; publicar conteúdo e conferir atualização; aceitar convite com conta correta; instalar com serviços próprios. Contrárias: ajuda constante, surpresa de privacidade, repetição de efeito, perda de contexto ou dependência do mantenedor. Não presumir êxito por volume/logins/silêncio.

Registrar relato/contexto disponível, tarefa, impacto, evidência, decisão e reteste. Roteiro guiado opcional serve a investigar um problema, sem fabricar resultados: abrir link, entrar, encontrar atividade, ler QR/reencontrar contato, publicar/corrigir conteúdo e tratar falha. Medir sucesso observado, tempo/erros/recuperação e compreensão quando realmente houver avaliação; sem metas arbitrárias ou representatividade presumida. Comparar estados vazio/cheio, conteúdo longo/cancelado, duas abas/rede lenta, sessão/revogação e recursos indisponíveis.

Aceite inicial: evidências dos fluxos essenciais, critérios operacionais cumpridos, falhas impeditivas corrigidas e retestadas, relatos recebidos revisados, versão/data/limitações e aprovação explícita do responsável. Sem mínimo fixo de visitantes ou evento real obrigatório. Distinguir teste técnico, feedback externo e piloto real; fluxo sem avaliação externa não é apresentado como validado com usuários. Evidências ainda não produzidas.
