# Produto e escopo

## Objetivo e público

Prosa promove participação, descoberta e relacionamentos em comunidades/eventos de tecnologia. Participantes consultam a programação, conhecem pessoas e visitam empresas; organizadores preparam e acompanham pelo Admin. É um projeto de portfólio que deve conseguir operar em produção, não somente demonstrar telas.

Produto aberto MIT: um evento por instalação independente com domínio, Dex/Admin, banco, arquivos, Google e equipe próprios. Responsável pela instalação configura serviços e primeiro Admin; pode ser também organizador ou participante, com vínculos separados. Não há piloto real ou data comprometida.

## MVP

- **Dex:** consulta pública de agenda/empresas; Google e perfil mínimo; QR pessoal, conexões e preferência de e-mail; visitas por QR de estande; consulta do próprio resultado; conta/privacidade, ajuda por e-mail, termos e exclusão.
- **Admin:** primeiro acesso controlado, convites/gestão de equipe; configuração de evento/cores; rascunho/publicação de agenda e empresas; QR de empresa; resultados autorizados, correções e encerramento.
- Admin e Editor têm poderes distintos. Sponsor só será entregue com missões, restrito à validação de missões da empresa vinculada.
- Nome é obrigatório; foto, empresa, cargo e interesses são opcionais. Imagens limitadas a foto de participante/palestrante e logo de empresa. E-mail e informações privadas não se tornam públicos por upload ou login.
- Online com recuperação de falhas: sem mutações offline, fila, cache dedicado para consulta offline ou PWA. Preservar conteúdo já carregado como anterior quando a atualização falhar; não anunciar sucesso sem servidor.

Regras completas em [acesso e participação](access-and-participation.md); contratos técnicos especificam a execução. Primeira integração: Admin publica uma atividade, visitante consulta na Dex sem login ou criação de participação. Visita/conexão não comprova presença física nem concede consentimento comercial.

## Depois do MVP

Módulos internos opcionais: missões QR/humanas/automáticas, tags/quizzes, XP/progressão, avaliações/avisos, passaporte/conquistas, tickets/resgates, sorteios/telão, análises/exportações e push/PWA. Habilitar exige módulo implementado, regras próprias e autorização no servidor; não basta ocultar menu. Não antecipar schema ou engine de plugins. Economia/premiação não bloqueiam a experiência base. Cobertura e dependências no roadmap/migração.

## Fora do plano atual

Multi-evento, organizações, quotas, cobrança, marketplace, super admin, seletor de evento, conta global, site institucional/construtor/APIs para site, white label completo ou troca de marca, apps nativos e plugins externos. Personalização inicial é de cores acessíveis. Fora do MVP: senha/reset/magic link, convite obrigatório de participante, validação de ingresso, suspensão/bloqueio pelo painel, capas/banners e novas superfícies de upload. Analytics/cookies opcionais, landing page ou página de obrigado não entram pelo guia base.

Outra edição recebe instalação nova; sem reset/reabertura, troca de evento ou transferência automática de pessoas/históricos. Migração de dados reais, substituição do legado e provisionamento não estão autorizados nesta etapa.

## Resultado e aceite

Priorizar instalação reproduzível, publicação verificável, orientação por agenda/local, reencontro de conexões e resultado recuperável sem duplicar efeitos. Compreensão de compartilhamento, acessibilidade e operação mobile fazem parte de cada jornada. Aceite exige evidências dos fluxos essenciais e aprovação explícita do responsável; não há mínimo de visitantes ou piloto obrigatório. Método em UX e critérios em operação; não inferir sucesso de silêncio ou quantidade de logins.
