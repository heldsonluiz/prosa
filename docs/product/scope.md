# Escopo e funcionalidades

## Limite atual

O produto é composto somente por **Prosa Dex** e **Prosa Admin**. O trabalho atual neste repositório é documental; os módulos abaixo são candidatos à implementação e não funcionalidades já disponíveis.

## Responsabilidades

| Prosa Dex                                           | Prosa Admin                                   |
| --------------------------------------------------- | --------------------------------------------- |
| Acesso e participação em eventos                    | Configuração da organização e dos eventos     |
| Perfil e preferências de participação               | Equipe, vínculos e permissões                 |
| Programação, palestras e comunicados                | Cadastro e publicação de conteúdo             |
| Atividades, QR Codes e progresso                    | Configuração e acompanhamento de atividades   |
| Networking e contatos autorizados                   | Gestão de empresas, missões e recompensas     |
| Passaporte, tickets e histórico, quando habilitados | Relatórios, auditoria e operações autorizadas |

As funcionalidades existentes na Pokédex e no painel são referência de domínio, não obrigação de reproduzir todo o legado na primeira versão.

## Primeira entrega funcional proposta

Uma fatia completa que permita:

1. Provisionar uma organização de teste com identidade configurada.
2. Vincular uma pessoa gestora a essa organização.
3. Criar um evento e cadastrar/publicar uma atividade simples pelo Admin.
4. Uma pessoa participante acessar o evento na Dex.
5. Exibir a atividade publicada, registrar uma interação autorizada e consultar o resultado no Admin.
6. Demonstrar que usuários de outra organização não conseguem acessar nem alterar esses dados.

O tipo concreto de atividade, o mecanismo de acesso ao evento e o fluxo de vínculo serão decididos antes dessa implementação. O desenho deve evitar que os primeiros testes dependam de todos os tipos de missão e recompensa.

## Evolução proposta

Depois de validar essa fatia, priorizar programação, empresas/visitas, missões, networking, gamificação, recompensas, notificações e relatórios conforme necessidade dos pilotos. Cada módulo precisa de escopo, permissões, estados e critérios de aceite próprios.

Reaproveitar regras e testes comprovados onde forem adequados. Não importar configurações, saldos, categorias, permissões ou pontuações de uma edição do DevFest como padrões universais.

## Fora do escopo inicial

- Site público, construtor de sites, templates de landing pages e APIs para sites de clientes.
- Migração de dados ou substituição operacional dos projetos atuais.
- Código diferente por organização ou execução de código fornecido pelo cliente.
- Instalações dedicadas e distribuição para infraestrutura de clientes.
- Contratação sem assistência, cobrança automática e matriz extensa de planos.
- Aplicativos nativos, marketplace e suporte a outras tecnologias de frontend.

Páginas de acesso, privacidade, termos e ajuda necessárias à Dex e ao Admin continuam dentro do produto; não constituem um terceiro site.
