# Roadmap e backlog

Execução iniciada em 30/11/2026: R02 parcialmente entregue (monorepo, apps, tooling e UI-base). R01/banco, autenticação e jornadas de evento ainda não implementados. IDs R/B preservam rastreabilidade; ordem numérica não define execução. Trabalhar por jornada: conferir origem, regra, UI e critério; extrair/adaptar, testar e registrar evidência/limitações. Não estimar data/custo sem decomposição. Stack/escopo aprovados não são escolhas abertas.

## Ordem e dependências

R00–R02 (desenho/modelo/fundação) → R03 (setup/login/perfil/equipe) → R06 base (agenda) → R07 base (empresas/visitas/scanner) → R08 (conexões). R13 acompanha desde R02 e conclui instalação/operação/aceite antes da demo pública. Módulos R04/R05/R09–R12 só depois do núcleo validado tecnicamente; pesquisa pode acompanhar sem bloquear toda a fundação.

| ID  | Entrega                                                | Dependência                                                     | Papel                                       |
| --- | ------------------------------------------------------ | --------------------------------------------------------------- | ------------------------------------------- |
| R00 | Decisões e protótipos das jornadas                     | Documentação inicial                                            | Fundação                                    |
| R01 | Identidade, evento único, participação e permissões    | Decisões de R00 usadas no modelo; pesquisa continua em paralelo | Fundação                                    |
| R02 | Monorepo executável, PostgreSQL e UI mínima            | Contratos usados de R01                                         | Fundação                                    |
| R03 | Configuração, administrador, login Google e perfil     | R01–R02                                                         | MVP                                         |
| R06 | Agenda/conteúdo; avaliações e avisos como extensões    | R03; R05 somente se extensão gerar XP                           | Agenda no MVP                               |
| R07 | Empresas e visitas; passaporte/contato como extensões  | R03; núcleo QR é parte de R07; R05 só para extensão com XP      | Visitas no MVP                              |
| R08 | Conexões diretas, QR pessoal e privacidade             | R03 e núcleo QR entregue em R07                                 | MVP                                         |
| R13 | Distribuição, confiabilidade, demonstração e validação | Transversal desde R02; MVP inclui R06/R07/R08 base              | MVP e produção                              |
| R04 | Missão QR simples                                      | Base do MVP e núcleo QR                                         | Módulo posterior                            |
| R05 | Pontos e progressão opcionais                          | Registros confiáveis das ações que pontuam                      | Módulo posterior                            |
| R09 | Missões avançadas, tags e validação humana             | R04 e domínios exigidos; R05 se pontuar                         | Módulos posteriores                         |
| R10 | Tickets, catálogo, estoque e resgates                  | R05 e política econômica                                        | Módulo posterior                            |
| R11 | Sorteios, fechamento e telão                           | R10 e elegibilidade definida                                    | Módulo posterior                            |
| R12 | Relatórios completos e exportações                     | Domínios analisados                                             | Posterior; resumo básico acompanha a função |

## Histórias

| ID  | Resultado                                                                           | Entrega              | Momento                                    |
| --- | ----------------------------------------------------------------------------------- | -------------------- | ------------------------------------------ |
| B01 | Separar identidade, participação e administração no evento único                    | R01                  | Fundação                                   |
| B02 | Executar Dex/Admin com contratos compartilhados, banco e verificações reproduzíveis | R02                  | Fundação                                   |
| B03 | Configurar primeiro administrador/evento por procedimento controlado                | R03                  | MVP                                        |
| B04 | Preparar o evento e convidar/revogar equipe autorizada                              | R03                  | MVP                                        |
| B05 | Entrar pelo link com Google e perfil mínimo                                         | R03                  | MVP                                        |
| B06 | Retomar destino após login/expiração e rejeitar contexto incompatível               | R03                  | MVP                                        |
| B07 | Publicar missão QR simples                                                          | R04                  | Módulo posterior                           |
| B08 | Concluir missão uma vez e consultar resultado                                       | R04                  | Módulo posterior                           |
| B09 | Acompanhar conclusões de missão no Admin                                            | R04                  | Módulo posterior                           |
| B10 | Recuperar câmera/sessão/rede sem repetir efeitos                                    | R07/R08 e depois R04 | MVP em cada ação                           |
| B11 | Aplicar pontuação opcional com política e histórico conhecidos                      | R05                  | Módulo posterior                           |
| B12 | Encontrar agenda publicada com horário/local e navegação clara                      | R06                  | MVP                                        |
| B13 | Publicar conteúdo e conferir quando aparece na Dex                                  | R06                  | MVP                                        |
| B14 | Criar conexão direta por QR com compreensão do compartilhamento                     | R08                  | MVP                                        |
| B15 | Operar validações autorizadas pelo celular                                          | R09                  | Conforme módulo                            |
| B16 | Configurar missões avançadas sem requisitos impossíveis                             | R09                  | Módulo posterior                           |
| B17 | Converter/resgatar com custo, escolha e resultado claros                            | R10                  | Módulo posterior                           |
| B18 | Operar fechamento/sorteios com consistência e histórico                             | R11                  | Módulo posterior                           |
| B19 | Analisar/exportar com finalidade, cobertura e permissão corretas                    | R12                  | Posterior; resumo básico acompanha recurso |
| B20 | Publicar e validar uma demonstração recuperável                                     | R13                  | MVP                                        |
| B21 | Cadastrar estande, visitar por QR uma vez e conferir resultado                      | R07                  | MVP                                        |
| B22 | Enviar imagens de conteúdo com autorização e referência válida                      | R02/R06/R07          | Conforme conteúdo do MVP                   |
| B23 | Configurar cores mantendo contraste e identidade Prosa                              | R02/R03              | MVP                                        |
| B24 | Habilitar módulos implementados sem ultrapassar permissões ou perder histórico      | Cada módulo          | Evolução                                   |
| B25 | Registrar procedência e preservar licenças na extração                              | Cada extração        | Transversal                                |
| B26 | Instalar/atualizar uma cópia independente com configuração e migrações verificadas  | R13                  | MVP                                        |

## Critérios por entrega

- **R00:** decisões/fontes explícitas e wireframes textuais preparados. Renderização, acessibilidade, pesquisa externa e validação em evento real continuam futuras; não exigir protótipo completo dos módulos.
- **R01/R02 — B01/B02/B22/B23:** schema sintético, migrações/índices/FKs, limites e permissões de servidor; singleton/identidade/vínculos separados; apps sem importação interna, contratos sem segredos, builds separados. Verificar sessão/driver/pool e concorrência reais, não só mocks. Primitivas acessíveis, tema claro/cor derivada e arquivos conforme contratos. Registrar versões e comandos reproduzíveis quando existirem.
- **R03 — B03–B06:** testar primeiro Admin autorizado e concorrente, setup persistido após mudanças/deploy, último Admin e recuperação manual ensaiada; convites com destinatário/escopo/prazo, reemissão/consumo concorrentes, vínculo prévio e limpeza terminal sem conta criada. Testar Google/callback/retorno manipulado, sessões isoladas/logout local e revogação. Participar cria vínculo após nome válido; Admin/manutenção não criam participação. Manutenção sem novos termos/18+, conta inexistente sem recriação. Aceites versionados, Google cancelado/falhado e troca de versão não fabricam consentimento. Fixar marco estatístico/retenção na primeira adesão. Novos logins preservam perfil e e-mail continua do provedor.
- **R06 — B12/B13:** comparar Admin/Editor, rascunho/público e revisão-base; publicar conjunto sem misturar versões ou sobrescrever concorrente. Testar conflito de sala/palestrante, limites semiabertos, paralelismo legítimo, cancelamento/substituição, geral sem conteúdo e fuso travado. Atualização manual e falha mantêm contexto sem anunciar atualização. Conferir nomes longos, dias, posição de retorno e ausência de busca/filtros. Arquivos exclusivos de snapshot antigo perdem acesso público.
- **R07 — B21/B10/B22:** ficha/logo publicados atomicamente, rascunho de Editor não vaza; QR estável entre publicações, substituição invalida código anterior. Arquivar/excluir sob referências/concorrência sem apagar histórico. Scanner com câmera negada/ausente, cancelar, nova ação para próxima leitura, código inválido/repetido/trocado e resposta perdida. Visita vigente única no banco; reversão com consolidada, promoção e datas originais sem duplicar pessoas. Admin vê só resultados permitidos; catálogo não tem busca.
- **R08 — B14/B10:** QR próprio, inválido/expirado/substituído e contexto incompatível; rotação em múltiplas abas, prévia versus confirmação, reenvio após remoção e leitura invertida. Relação bilateral, preferência de e-mail independente/default falso, revogação, remoção/reconexão e campos visíveis corretos. Correção de ocorrência antiga não desfaz confirmação posterior; reversão não restaura contato. Busca só nas conexões próprias por nome/empresa. Sem pontos ou retroatividade implícita.
- **R13 — B20/B25/B26:** cumprir a matriz de evidências de operação, incluindo retenção com job atrasado, limpeza idempotente/objetos falhos, contas nunca vinculadas/ex-equipe/Admin participante, agregação em exclusões simultâneas e recadastro sem identidade oculta. Limpar convites/snapshots/recibos. Ensaiar restauração isolada com exclusão, QR trocado, revogação, fechamento e travas posteriores ao snapshot. Testar dispositivos/câmera, teclado/zoom, rede e carga; instalação/atualização com serviços próprios e procedência registrada.
- **Extensões:** R04 missão não exige XP; R05 crédito único por par e política versionada sem recalcular passado; R09 validação humana/quiz/tags requer escopo, tentativas concorrentes e dependências sem ciclos; R10 exige saldo/estoque/estorno/economia definidos e sem entrega dupla; R11 exige elegibilidade/snapshot, simulação isolada e retomada idempotente; R12 exige pergunta/janela/denominador e autorização por exportação, sem consentimento inferido. Políticas específicas devem ser aprovadas na entrega do módulo, não são pendências do núcleo.

## Marcos e conclusão

**G0:** desenho implementável; **G1:** agenda integrada com R01–R03/R06; **G2:** MVP instalável com R07/R08 e R13 aplicável; **G3:** módulos selecionados; **G4:** capacidades da migração com destino explícito. R14/G5 (multi-evento) foram retirados. Concluir base não conclui suas extensões.

Por entrega, registrar versão, origem/avisos, testes realmente executados, limitações e diferenças deliberadas; atualizar o estado da capacidade. G2 exige aceite explícito do responsável e controles operacionais, sem mínimo fixo de visitantes/piloto. Teste técnico, publicação e silêncio não são validação com usuários. Avaliação em UX; evidências/publicação em operação. R02 está parcial; seu aceite completo ainda exige PostgreSQL e verificações de segurança/integração. As demais entregas permanecem futuras.
