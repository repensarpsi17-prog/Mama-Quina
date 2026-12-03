# Mama Quina — Plano de desenvolvimento

## Direção
- Concierge próprio com rede curada de parceiros.
- Público brasileiro e internacional.
- Idiomas: português (PT-BR), inglês e espanhol.
- Posicionamento: atendimento personalizado, discrição, confiança e experiências de alto padrão.

## Etapa 1 — Base institucional
- [x] Projeto React, TypeScript e Vite.
- [x] Página inicial responsiva e seletor PT / EN / ES.
- [x] Categorias de serviços e processo concierge.
- [x] Evitar publicar contatos, parceiros e preços não confirmados.
- [ ] Validar marca, logotipo, identidade visual e textos comerciais.

## Etapa 2 — Jornada do cliente
- [x] Formulário visual demonstrativo em três idiomas.
- [x] Campos iniciais e consentimento demonstrativo.
- [x] Fluxo e estados de solicitação documentados.
- [ ] Definir política de privacidade e termos antes de coletar dados reais.
- [ ] Confirmar canal oficial de atendimento e dados de contato.
- [ ] Conectar formulário ao backend e testar envio real.

## Etapa 3 — Operação e administração
- [x] Protótipo visual do painel em `/admin`.
- [x] Estrutura inicial de banco de dados e políticas RLS em SQL.
- [x] Edge Function de recebimento preparada.
- [ ] Criar projeto Supabase e aplicar migração.
- [ ] Implantar função e configurar segredos no servidor.
- [ ] Implementar autenticação e autorização administrativa.
- [ ] Conectar módulos de solicitações, clientes e parceiros ao banco.
- [ ] Implementar CAPTCHA, rate limiting, auditoria e backups.

## Etapa 4 — Publicação
- [x] Workflow de compilação automatizada adicionado ao GitHub.
- [x] Build de produção do front-end aprovado pelo GitHub Actions (revisão `6f494ed`).
- [ ] Validar novamente após as últimas alterações e testar a Edge Function separadamente.
- [ ] Escolher e configurar hospedagem / importação Lovable.
- [ ] Configurar domínio, DNS e variáveis de ambiente.
- [ ] Revisar SEO, acessibilidade, desempenho e segurança.
- [ ] Testar em celular, tablet e computador.
- [ ] Publicar somente após validar conteúdo, backend e canais oficiais.

## Estado atual — 03/12/2026
O repositório possui a base institucional, formulário demonstrativo, protótipo administrativo e arquivos iniciais para o backend. Não há ainda um backend conectado, autenticação, envio real de solicitações, pagamentos ou reservas. O workflow de build foi adicionado, mas ainda não há execução confirmada no histórico de Actions.

## Dependências externas
A ativação final exige ações em contas controladas pelo responsável do negócio: criar o projeto Supabase, configurar segredos, escolher hospedagem/domínio, confirmar contatos e aprovar os textos legais. Nenhuma credencial privada deve ser enviada pelo chat ou gravada no repositório.
