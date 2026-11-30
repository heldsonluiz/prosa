# Guia base para novos projetos

Referência opcional, independente de linguagem, framework, banco ou fornecedor. Define resultados e verificações, não ferramentas nem funcionalidades obrigatórias. Aplicar itens web somente a produtos web; registrar “não aplicável” com motivo. Não comprova que projetos anteriores já atendem tudo. Decisões específicas pertencem ao produto, não a este guia.

## Produto e documentação

Definir objetivo/público, tarefas essenciais, limites, dados tratados, responsabilidades e critérios de aceite antes da solução. Separar conta, vínculo e permissão quando forem conceitos distintos. Escolher a menor arquitetura que permite testar/operar; evitar camadas vazias, antecipação de módulos e dependências sem uso.

Uma fonte por regra. Documentar decisão/motivo, contratos, forma de verificar e limitações; exemplos não são evidências. Incorporar ajustes à seção responsável em vez de anexar rodadas. Não manter histórico de perguntas como manual ativo. Não inventar comandos/versões/resultados e não declarar validação externa sem execução. Preservar trabalho existente e distinguir local, commit, push e publicação.

## Interface e acessibilidade

Hierarquia clara, vocabulário familiar, ações previsíveis e layouts pela tarefa; retorno preserva contexto. Confirmar operação destrutiva e explicar consequências. Diferenciar vazio, busca sem resultado, carregamento, erro confirmado e resposta perdida. Evitar esperas artificiais; não apagar campos em erro. Após sucesso, limpar formulário somente se a tarefa estiver concluída e sem destruir resultado/contexto útil.

Responsivo com conteúdo realista, sem overflow horizontal acidental ou bloqueio da rolagem vertical. Menu mobile, teclado virtual, safe areas, orientação, texto ampliado, toque e foco precisam funcionar. Logo aponta para home quando houver; links de telefone/e-mail/redes usam destinos acionáveis. Não criar home, CTA fixo ou menu sem utilidade por copiar modelo.

Navegação por teclado, ordem/foco visíveis, diálogos com retorno de foco, rótulos e erros associados, anúncios acessíveis, alt significativo para imagens informativas e alt vazio para decorativas. Contraste texto normal ≥4,5:1, texto grande ≥3:1 e controles/indicadores aplicáveis ≥3:1; não depender só de cor, hover, ícone ou movimento. Respeitar redução de movimento. Automação complementa teste manual/dispositivos, não certifica acessibilidade.

## Formulários, ações e arquivos

Validar no servidor e repetir validações úteis no cliente; mensagens por campo preservam dados e orientam correção/foco. Prevenir envio repetido e confirmar no servidor antes de sucesso. Timeout não prova falha de gravação: recuperar resultado ou repetir idempotentemente, sem efeito duplicado. Resolver concorrência no banco/serviço, não só desabilitando botão.

Upload exige autorização, tipo real/decodificação/tamanho/dimensões, limites de processamento, nome/chave segura e destino apropriado. Rejeitar conteúdo malformado, execução/script e formatos fora do contrato. Separar privado/publicado, referência e bytes; trocar sem perder arquivo vigente em falha, limpar órfãos sem apagar compartilhados. Não buscar URL arbitrária nem expor armazenamento privado por conhecer caminho.

## Segurança e privacidade

Segredos e operações privilegiadas somente na camada confiável. Não expor `.env`, chaves privadas, senhas, tokens ou credenciais no código, bundle, Git, logs, URLs ou exemplos; credencial pública de cliente não deve ser confundida com segredo, mas nunca substitui autorização. Login real e painel protegido; servidor verifica identidade, papel, recurso, estado e contexto em toda operação. Privilégio mínimo e revogação efetiva.

Consultas parametrizadas contra injeção, controles de origem/CSRF e CORS restrito, cookies/headers adequados, HTTPS quando aplicável. Limitar abuso em login/cadastro/mutações sem bloquear comunidade só por IP compartilhado. Debug e detalhes internos não aparecem em produção; erros mostram orientação/ID técnico, sem SQL/stack/dados pessoais. Não confiar em IDs, saldos ou permissões informados pela UI.

Mapear dados, finalidades, acesso, hipóteses aplicáveis, retenção, direitos e responsáveis. Não usar aceite de termos como autorização genérica, nem considerar ausência de nome suficiente para anonimização. Consentimentos opcionais específicos/default desligado e revogação clara. Diferenciar vencimento de acesso, elegibilidade de limpeza e conclusão física; bloquear finalidade expirada mesmo com tarefa atrasada. Logs, backups e suporte têm políticas próprias. Textos LGPD/contratos devem corresponder à operação real; checklist não é parecer jurídico ou certificação.

## Checklist web quando aplicável

- 404 própria, carregamento e falha recuperáveis; título/descrição por página; Open Graph e favicons; robots/sitemap só para páginas públicas. Indexação não protege rota privada.
- CTA claro no topo quando fizer parte da tarefa; fixo no mobile somente se útil e sem cobrir conteúdo/controles. Obrigado ou confirmação dedicada somente quando a jornada pedir.
- Privacidade, termos/serviço e contato real acessíveis; domínio próprio/HTTPS conforme distribuição. Banner de cookies/analytics somente se houver tecnologia/finalidade que o justifique e escolha aprovada, sem inserir rastreamento por padrão.
- Conferir links/botões/footer, títulos/metadados, favicon, ano quando exibido e menus mobile; remover placeholders e menus inúteis. Não criar seção só para preencher template.
- Imagens dimensionadas/comprimidas e formatos adequados, sem deformação; otimizar carregamento sem quebra de contexto ou foco. Verificar responsividade e desempenho com rede/dispositivo realistas.

## Direção visual preferida

Evitar por padrão: gradiente roxo/azul, neon sobre preto, vidro em cards, sombras exageradas, eyebrow em todos os títulos, tag “ao vivo” sem função, chips decorativos, ícones coloridos em KPIs, pílulas verdes com setas, emojis em títulos, ícones de brilho, faixas coloridas nas bordas e “bem-vindo de volta” sem utilidade. Gráficos precisam responder uma pergunta: evitar rosca com total central, excesso de cores e sparklines pequenas sem leitura útil. São preferências de projeto, não proibições que dispensam avaliar a tarefa.

## Entrega e operação

Conferir autoria/licenças/assets antes de copiar; preservar avisos. Usar fixtures sintéticas, sem marcas/credenciais/pessoas reais da origem por omissão. Ambientes explícitos, configuração sem segredos e documentação reproduzível. Antes de escrita operacional, conferir destino/contexto/recurso e reler o resultado; não migrar, apagar ou replicar dados sem autorização correspondente.

Testar os riscos da mudança: autorização, integridade/concorrência, recuperação de falhas, acessibilidade, mobile e fluxos essenciais. Não escrever testes que apenas espelham implementação ou repetir verificações sem motivo. Registrar o que não foi validado. Publicação exige orçamento/limites, monitoramento/suporte, limpeza, backup e restauração coerente comprovados quando houver dados persistentes; não prometer gratuidade, escala, perda máxima ou disponibilidade sem evidência.

Atualizar schema/apps de forma compatível e manter recuperação verificada; rollback de código não é rollback de dados. Cópia antiga não pode reativar dado apagado, sessão, privilégio ou código revogado. Aceitar com versão, evidências, limitações e responsável; concluir documentação não significa implementar ou autorizar deploy.
