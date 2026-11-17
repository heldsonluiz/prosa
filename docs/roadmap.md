# Roadmap inicial

A sequência abaixo é proposta. Não constitui promessa de prazo ou compromisso de entregar todos os módulos do legado.

## Fase 0 — Fundação documental

- [x] Visão e limites do produto.
- [x] Responsabilidades de Dex e Admin.
- [x] Decisões aceitas e questões em aberto separadas.
- [x] Arquitetura e modelo de domínio conceituais.
- [x] Critérios de segurança e guia de qualidade.
- [ ] Definir a primeira fatia funcional e os detalhes que ela exige.

**Saída:** documentação navegável e decisões suficientes para começar uma base técnica pequena.

## Fase 1 — Base técnica

- [ ] Selecionar versões compatíveis e configurar workspaces.
- [ ] Criar aplicações Next.js de Dex e Admin.
- [ ] Configurar tipos, lint, formatação e testes.
- [ ] Criar somente os pacotes compartilhados efetivamente necessários.
- [ ] Definir configuração e destinos de teste sem reutilizar os sistemas atuais.

**Saída:** as duas aplicações executam localmente e suas verificações são reproduzíveis, sem funcionalidades simuladas apresentadas como prontas.

## Fase 2 — Identidade, escopo e acesso

- [ ] Especificar contratos de usuário, organização, evento e vínculos.
- [ ] Resolver estratégia de identidade e sessão entre aplicações.
- [ ] Implementar autorização por contexto e provisionamento assistido inicial.
- [ ] Criar fixtures de duas organizações e diferentes eventos.
- [ ] Testar isolamento e revogação por acesso direto às operações.

**Saída:** contextos e permissões demonstrados por testes, sem acesso cruzado entre organizações.

## Fase 3 — Primeira fatia funcional

- [ ] Criar/configurar um evento pelo Admin.
- [ ] Cadastrar e publicar uma atividade simples.
- [ ] Permitir acesso do participante ao evento na Dex.
- [ ] Exibir atividade, registrar uma interação válida e refletir o resultado na gestão.
- [ ] Tratar estados de carregamento, vazio, erro e acesso negado.

**Saída:** fluxo completo [definido no escopo](product/scope.md), validado com dois clientes sintéticos e navegação mobile.

## Fase 4 — Módulos priorizados e identidade

- [ ] Definir prioridade e critérios de cada módulo reaproveitável.
- [ ] Extrair regras e testes úteis do legado sem copiar configuração de edição.
- [ ] Implementar identidade configurável dentro dos limites aprovados.
- [ ] Integrar módulos necessários aos primeiros pilotos.

**Saída:** uma experiência utilizável, com diferenças de organização expressas por configuração e dados, sem forks de cliente.

## Fase 5 — Piloto assistido

- [ ] Definir ambientes, publicação compatível, reversão e recuperação de dados.
- [ ] Rever permissões, privacidade, retenção e termos antes de coletar dados reais.
- [ ] Validar operação e suporte durante um evento.
- [ ] Medir resultados úteis e revisar escopo, limites e oferta comercial.

**Saída:** evidência de funcionamento e aprendizado com o piloto. Migração de dados existentes, cobrança automática e outras expansões exigem planejamento próprio.
