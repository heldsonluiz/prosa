# ADR 0001 — Produto SaaS e monorepo de Dex e Admin

- **Estado:** aceito.
- **Data do registro:** 17 de novembro de 2026.
- **Origem:** decisões de produto estabelecidas com o responsável pelo Prosa.

## Contexto

A Pokédex e o painel atuais possuem funcionalidades úteis para comunidades e eventos, mas estão associados a uma organização e edição específicas. Sua evolução em repositórios distintos também exige manter contratos e regras compatíveis manualmente.

O Prosa deve transformar esse domínio em produto reutilizável, operado como serviço, com identidade configurável e múltiplas organizações.

## Decisões

1. Usar Prosa como marca da plataforma, com Prosa Dex para participantes e Prosa Admin para gestão.
2. Manter Dex e Admin como aplicações do mesmo monorepo e da mesma distribuição do produto.
3. Compartilhar contratos e regras de negócio; evitar duplicação por aplicativo e por cliente.
4. Oferecer o produto como SaaS, com dados e permissões isolados por organização e evento.
5. Separar identidade de usuário da participação em cada evento.
6. Adotar a base tecnológica da Pokédex para as duas aplicações, com versões e integração validadas durante a implementação.
7. Manter site público e integrações de sites fora do escopo atual.
8. Iniciar pela documentação, sem criar aplicações, provisionar ambientes ou migrar dados nesta etapa.

## Consequências

- Alterações que afetem os dois apps podem ser revisadas e testadas no mesmo repositório.
- Publicação conjunta do produto requer compatibilidade durante a transição, não apenas uma mudança no mesmo commit.
- Isolamento, autorização e vínculos de usuário precisam ser redesenhados para múltiplas organizações.
- A marca DevFest e parâmetros específicos de uma edição não são padrões do produto.
- Regras e testes existentes podem ser reaproveitados após avaliação; dados e credenciais não serão copiados.

## O que esta decisão não define

Estrutura física do Firestore, papéis finais, cobrança, hospedagem, domínios, sessões entre aplicações, retenção, limites comerciais e cronograma. Ver [questões em aberto](open-questions.md).
