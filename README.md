# Mama Quina — Luxury Concierge

Plataforma independente de concierge para clientes brasileiros e internacionais.

## Modelo e posicionamento
- Concierge próprio apoiado por uma rede curada de parceiros.
- Atendimento em português (PT-BR), inglês e espanhol.
- Experiências personalizadas, discrição e atenção em cada etapa.
- Nenhum parceiro, preço, disponibilidade ou serviço é anunciado como confirmado sem validação.

## Estrutura atual
- `src/App.tsx`: página institucional e seletor de idioma.
- `src/RequestForm.tsx`: formulário demonstrativo de solicitação em PT / EN / ES.
- `src/Admin.tsx`: protótipo visual do painel administrativo em `/admin`.
- `src/styles/global.css`: identidade visual e responsividade.
- `supabase/migrations`: rascunho de esquema SQL com políticas RLS.
- `supabase/functions/submit-request`: função de recebimento de solicitações.
- `docs`: briefing, fluxo operacional, escopo do painel e instruções de configuração.

## Desenvolvimento local
```bash
npm install
npm run dev
```

Para gerar a versão de produção:
```bash
npm run build
npm run preview
```

## Estado real do projeto
A página institucional, o formulário e o painel visual estão no repositório. O formulário ainda é demonstrativo e não envia nem armazena solicitações. O painel usa registros fictícios e não possui autenticação nem persistência.

O esquema SQL e a Edge Function Supabase são uma base técnica preparada, mas ainda não foram aplicados ou implantados em um projeto Supabase. Não inserir dados reais de clientes nesta versão.

## Antes de operar
1. Criar e configurar projeto Supabase sob controle do negócio.
2. Aplicar a migração e implantar a Edge Function com segredos somente no servidor.
3. Configurar autenticação administrativa e validar políticas RLS.
4. Integrar formulário e painel ao backend.
5. Implementar CAPTCHA, limitação de requisições, backups e monitoramento.
6. Publicar política de privacidade, termos, canal oficial e dados de contato confirmados.
7. Testar compilação, fluxo de envio, permissões e experiência em dispositivos.

Nunca publicar a chave `service_role` no navegador, em variáveis `VITE_*` ou no GitHub.
