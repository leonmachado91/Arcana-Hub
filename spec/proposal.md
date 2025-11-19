# Proposta de Implementação: Marco 0 - Fundação e Configuração

## Contexto
Atualmente, a aplicação `Arcana Hub` é um protótipo visual funcional ("mockup") construído com Next.js, Tailwind CSS e componentes Shadcn/UI. A navegação é simulada via estado (`useState`) e não há persistência de dados ou autenticação real.

O objetivo deste marco é estabelecer a fundação técnica necessária para transformar o protótipo em uma aplicação funcional, conectando-a ao Supabase para autenticação e banco de dados.

## Arquitetura Proposta

### 1. Integração com Supabase (Via CLI)
- **Workflow**: Utilizaremos o `Supabase CLI` para gerenciar o banco de dados.
    - O usuário realiza o login (`npx supabase login`).
    - O usuário fornece o `Project ID` e as chaves.
    - Nós vinculamos o projeto (`npx supabase link`).
    - Nós criamos e aplicamos as migrações (`npx supabase db push`).
- **Cliente**: Utilizar `@supabase/ssr` para integração segura com Next.js (App Router).
- **Autenticação**: Configurar o Supabase Auth para gerenciar usuários.

### 2. Estrutura de Pastas e Cliente
- Criar `lib/supabase/client.ts` (Client Component client)
- Criar `lib/supabase/server.ts` (Server Component client)
- Criar `lib/supabase/middleware.ts` (Middleware para proteção de rotas)
- **Tipagem**: Gerar tipos TypeScript automaticamente via CLI (`lib/database.types.ts`).

### 3. Variáveis de Ambiente
- Definir `.env.local` com `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` e `SUPABASE_PROJECT_ID`.

## Mudanças no Fluxo
- **Recomendação**: Manter a estrutura atual por enquanto para focar na integração do backend, mas preparar o terreno para migrar para o App Router real (rotas `/login`, `/campaign`, etc.) no futuro.

## Próximos Passos
Após a aprovação desta proposta, executaremos as tarefas listadas em `spec/tasks.md`.
