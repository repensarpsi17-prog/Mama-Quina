# Painel administrativo — Mama Quina

## Objetivo
Organizar a operação do concierge em uma área interna, com visão geral, solicitações, clientes e parceiros.

## Estado atual
A rota `/admin` apresenta um protótipo visual com registros fictícios. O status das solicitações pode ser alterado apenas durante a sessão do navegador. Os dados não são persistidos e desaparecem ao recarregar a página.

**Importante:** o protótipo não possui autenticação, controle de permissões, banco de dados ou proteção de dados reais. Não inserir informações pessoais ou de clientes nesta versão.

## Módulos previstos
1. **Visão geral:** indicadores operacionais e solicitações recentes.
2. **Solicitações:** identificação, serviço solicitado, datas, prioridade, responsável, histórico e status.
3. **Clientes:** dados de contato estritamente necessários, preferências autorizadas e histórico de atendimento.
4. **Parceiros:** categoria, dados comerciais, serviços, área atendida, documentos e situação de validação.

## Fluxo sugerido de uma solicitação
Nova → Em análise → Proposta enviada → Confirmada → Em atendimento → Concluída.

Estados complementares a definir: Aguardando cliente, Recusada e Cancelada.

## Próxima etapa técnica
Antes de operar com dados reais, implementar:
- autenticação segura e acesso individual;
- banco de dados e regras de autorização no servidor;
- validação de formulários e trilha de auditoria;
- política de privacidade, retenção e exclusão de dados;
- integração do canal oficial de atendimento, somente depois de o contato ser confirmado.

## Decisões de operação ainda pendentes
- Quem terá acesso administrativo (somente a pessoa responsável ou equipe);
- canal oficial para receber solicitações;
- dados mínimos necessários para cadastro de clientes;
- critérios para aprovar e manter parceiros;
- responsáveis e prazos internos para cada etapa.

## Princípio de segurança
Não armazenar dados de pagamento, documentos pessoais ou informações sensíveis sem necessidade clara, base legal, controles técnicos e processo definido. A versão demonstrativa não deve ser usada como sistema operacional.
