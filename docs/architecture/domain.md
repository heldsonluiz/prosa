# Modelo de domínio

## Premissas aceitas

- Há múltiplas organizações, com múltiplos eventos por organização.
- Identidade de usuário e participação no evento são conceitos separados.
- Permissões e acesso a dados devem respeitar organização e evento.
- Organização, evento e pessoa não podem ser associados por valores enviados pelo cliente sem validação.

## Modelo conceitual proposto

Os nomes abaixo não constituem schemas, caminhos de coleções nem contratos finais.

| Entidade                   | Responsabilidade e relações                                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Usuário                    | Identidade estável na plataforma; pode ter vínculos com organizações e participações em diferentes eventos                         |
| Organização                | Cliente da plataforma; contém configurações, equipe e eventos                                                                      |
| Vínculo organizacional     | Associa usuário, organização, situação do vínculo e permissões administrativas pertinentes                                         |
| Evento                     | Pertence a uma organização; define conteúdo, calendário, configuração e disponibilidade das atividades                             |
| Participação               | Associa usuário ao evento; contém dados específicos da participação e seu histórico, sem tornar a pessoa administradora por padrão |
| Vínculo operacional        | Concede poderes delimitados no evento, podendo restringir recursos como uma empresa; necessidade de entidade própria a validar     |
| Configuração de identidade | Parâmetros permitidos de apresentação da organização e/ou evento; herança e precedência a definir                                  |
| Registro de auditoria      | Identifica ator, escopo, ação e momento das operações relevantes, sem guardar segredos nem conteúdo pessoal desnecessário          |

```text
Usuário ── Vínculo organizacional ── Organização
                                     └── Evento ── Participação ── Usuário
```

## Regras que o desenho precisa preservar

- Uma pessoa pode participar de vários eventos sem misturar pontuação, tickets, conexões ou histórico.
- Um usuário não obtém acesso administrativo por simplesmente participar de um evento.
- Um administrador de organização não obtém poderes sobre outras organizações.
- O operador da plataforma possui poderes próprios, distintos dos poderes de cliente; o uso desses poderes deve ser controlado e auditável.
- Convites, adesão a eventos e associação de contas precisam de regras explícitas. Não usar apenas igualdade de e-mail como autorização para fundir contas.
- IDs estáveis devem existir independentemente de nome, domínio e e-mail de exibição.
- Uma referência para evento ou recurso de outra organização deve ser rejeitada.
- Participação no produto não implica consentimento comercial para empresas.
- Desativação de organização, encerramento de evento e exclusão de dados são operações diferentes, com efeitos e preservação de histórico definidos.

## Funcionalidades dependentes do evento

Missões, empresas, programação, avaliações, conexões, recompensas e demais recursos devem declarar seu escopo. Recursos compartilhados entre eventos, se necessários, exigem regra própria; não devem surgir por omissão de filtros.

Pontos, saldos, resgates e demais efeitos derivados não podem ser arbitrariamente informados por um formulário. O servidor valida o contexto e aplica regras consistentes e, quando necessário, idempotentes.

## Decisões antes de persistir dados

- Estrutura física no Firestore e estratégia de isolamento.
- Campos obrigatórios de escopo e forma de resolver cada contexto.
- Vínculos únicos, revogação e estados de convite/participação.
- Matriz de capacidades e papéis iniciais.
- Origem de cada campo de perfil e limites da visibilidade entre pessoas.
- Estados do evento e operações permitidas em cada estado.
- Política de retenção, exclusão e auditoria.

O `eventId` fixo de uma implantação do projeto anterior não deve ser transportado como modelo global do Prosa. Não iniciar a gravação de documentos reais antes de definir contratos e permissões correspondentes.
