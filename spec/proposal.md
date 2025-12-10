# Proposta de Implementação Completa - Arcana Hub

## Sumário Executivo

Este documento apresenta a proposta técnica completa para transformar o protótipo atual do Arcana Hub em uma aplicação totalmente funcional. O projeto consiste em um webapp de RPG colaborativo em tempo real, construído com **Next.js + Supabase**, seguindo uma abordagem mobile-first.

O protótipo atual possui a estrutura base configurada (Marco 0) e componentes de UI mockados. Esta proposta detalha a implementação dos **Marcos 1-7** conforme o roadmap, abrangendo:

- Sistema de autenticação e perfil de usuário
- Gestão de campanhas multiplayer
- Criação colaborativa de mundo em tempo real
- Fichas de personagem dinâmicas com dados secretos
- Sala de jogo interativa com sincronização em tempo real
- Mecânicas de jogo automatizadas (testes, combate, estados)

---

## Análise do Estado Atual

### ✅ O que já existe (Marco 0 - Concluído)

| Item | Status |
|------|--------|
| Projeto Next.js inicializado | ✅ |
| Supabase configurado | ✅ |
| TypeScript configurado | ✅ |
| Estrutura de pastas organizada | ✅ |
| Componentes shadcn/ui instalados | ✅ |
| Schema básico (`profiles`, `campaigns`) | ✅ |
| RLS habilitado (negação padrão) | ✅ |

### 🔲 O que precisa ser implementado (Marcos 1-7)

O protótipo possui componentes de UI em `components/arcana/`, mas:
- A lógica de negócios não está conectada ao Supabase
- O schema do banco de dados está incompleto
- Políticas RLS não foram implementadas
- Sincronização em tempo real não existe
- As mecânicas de jogo não estão automatizadas

---

## Arquitetura Proposta

### Stack Tecnológica

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js)                    │
├─────────────────────────────────────────────────────────┤
│  UI Layer          │  State Layer       │  Data Layer   │
│  ─────────         │  ───────────       │  ──────────   │
│  React Components  │  Zustand (UI)      │  Supabase     │
│  shadcn/ui         │  TanStack Query    │  Client       │
│  Tailwind CSS      │  (Server State)    │               │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                   BACKEND (Supabase)                     │
├─────────────────────────────────────────────────────────┤
│  Auth    │  Database   │  Realtime   │  Storage        │
│  ─────   │  ─────────  │  ─────────  │  ─────────      │
│  Email/  │  PostgreSQL │  Broadcast  │  Avatars        │
│  Password│  RLS        │  Presence   │  Character Imgs │
│          │  Functions  │  Channels   │                 │
└─────────────────────────────────────────────────────────┘
```

### Estrutura de Diretórios Proposta

```
app/
├── (auth)/
│   ├── login/page.tsx
│   └── signup/page.tsx
├── (app)/
│   ├── menu/page.tsx
│   ├── campaign/
│   │   ├── [id]/
│   │   │   ├── waiting-room/page.tsx
│   │   │   ├── world-creation/page.tsx
│   │   │   ├── character-creation/page.tsx
│   │   │   └── play/page.tsx
│   │   └── new/page.tsx
│   └── profile/page.tsx
└── layout.tsx

lib/
├── supabase/
│   ├── client.ts
│   ├── server.ts
│   └── middleware.ts
├── stores/
│   ├── gameStore.ts
│   ├── campaignStore.ts
│   └── userStore.ts
├── hooks/
│   ├── useRealtime.ts
│   ├── useCampaign.ts
│   └── useCharacter.ts
├── services/
│   ├── authService.ts
│   ├── campaignService.ts
│   ├── characterService.ts
│   └── gameService.ts
└── types/
    └── game.types.ts
```

---

## Modelo de Dados Completo

### Diagrama de Relacionamentos

```mermaid
erDiagram
    profiles ||--o{ campaign_players : "participa"
    profiles ||--o{ campaigns : "cria como host"
    profiles ||--o{ characters : "controla"
    
    campaigns ||--o{ campaign_players : "contém"
    campaigns ||--o{ characters : "contém"
    campaigns ||--o{ campaign_declarations : "possui"
    campaigns ||--|| current_scene_tarot : "tem"
    
    characters ||--o{ character_advantages : "possui"
    characters ||--o{ character_disadvantages : "possui"
    characters ||--o{ active_states : "tem"
    
    static_advantages ||--o{ character_advantages : "referencia"
    static_disadvantages ||--o{ character_disadvantages : "referencia"
    static_states ||--o{ active_states : "referencia"
    static_tarot_cards ||--o{ current_scene_tarot : "referencia"
```

### Tabelas a Criar

#### 1. Tabelas de Junção

| Tabela | Propósito |
|--------|-----------|
| `campaign_players` | Relacionamento M:N entre usuários e campanhas |
| `character_advantages` | Vantagens selecionadas por personagem |
| `character_disadvantages` | Desvantagens selecionadas por personagem |

#### 2. Tabelas Dinâmicas

| Tabela | Propósito |
|--------|-----------|
| `characters` | Fichas de personagem (dados públicos e secretos) |
| `campaign_declarations` | Declarações sobre o mundo |
| `active_states` | Estados ativos em personagens |
| `current_scene_tarot` | Cartas da cena atual |
| `campaign_secrets` | Pool de segredos antes da distribuição |

#### 3. Tabelas Estáticas (Lookup)

| Tabela | Propósito |
|--------|-----------|
| `static_advantages` | Catálogo de vantagens do jogo |
| `static_disadvantages` | Catálogo de desvantagens |
| `static_states` | Catálogo de estados possíveis |
| `static_tarot_cards` | Cartas dos 4 baralhos de tarô |

---

## Estratégia de Segurança (RLS)

### Funções Auxiliares

```sql
-- Verifica se o usuário é membro de uma campanha
CREATE FUNCTION is_campaign_member(campaign_id BIGINT)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM campaign_players
    WHERE campaign_id = $1 AND user_id = auth.uid()
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- Verifica se o usuário é o host da campanha
CREATE FUNCTION is_campaign_host(campaign_id BIGINT)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM campaigns
    WHERE id = $1 AND host_id = auth.uid()
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- Verifica se o usuário é dono do personagem
CREATE FUNCTION is_character_owner(character_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM characters
    WHERE id = $1 AND user_id = auth.uid()
  );
$$ LANGUAGE sql SECURITY DEFINER;
```

### Matriz de Permissões

| Tabela | SELECT | INSERT | UPDATE | DELETE |
|--------|--------|--------|--------|--------|
| `profiles` | Público | Trigger Auth | Próprio | - |
| `campaigns` | Membro | Autenticado | Host | Host |
| `campaign_players` | Membro | Autenticado | - | Próprio/Host |
| `characters` | Dono (completo) / Membro (PUBLIC VIEW) | Autenticado | Dono | Dono |
| `character_advantages` | Dono | Dono | - | Dono |
| `active_states` | Membro | Dono | Dono | Dono |

### View para Dados Públicos de Personagens

```sql
CREATE VIEW public_characters AS
SELECT 
  id, user_id, campaign_id, name, image_url, progress_track
FROM characters;
```

---

## Sistema de Sincronização em Tempo Real

### Canais e Eventos

```typescript
// Canal principal por campanha
const channel = supabase.channel(`campaign:${campaignId}`);

// Subscrições de mudanças no banco
channel
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'campaign_players',
    filter: `campaign_id=eq.${campaignId}`
  }, handlePlayerChange)
  .on('postgres_changes', {
    event: 'UPDATE',
    schema: 'public',
    table: 'campaigns',
    filter: `id=eq.${campaignId}`
  }, handleCampaignUpdate)
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'active_states'
  }, handleStateChange)
  .on('broadcast', { event: 'test_proposed' }, handleTestProposed)
  .on('broadcast', { event: 'test_result' }, handleTestResult)
  .on('broadcast', { event: 'dice_rolled' }, handleDiceRoll)
  .on('presence', { event: 'sync' }, handlePresenceSync)
  .subscribe();
```

### Eventos Críticos

| Evento | Tipo | Gatilho | Ação no Cliente |
|--------|------|---------|-----------------|
| `player.joined` | DB Change | INSERT campaign_players | Adicionar à lista de jogadores |
| `player.left` | DB Change | DELETE campaign_players | Remover da lista |
| `scene.started` | DB Change | UPDATE campaigns.current_scene | Atualizar dashboard |
| `tarot.drawn` | DB Change | INSERT current_scene_tarot | Exibir cartas |
| `test.proposed` | Broadcast | RPC do narrador | Modal de teste (privado) |
| `test.result` | Broadcast | RPC do jogador | Notificação pública |

---

## Fluxos de Mecânicas Automatizadas

### Teste de Dificuldade

```mermaid
sequenceDiagram
    participant N as Narrador
    participant S as Supabase
    participant J as Jogador Alvo
    participant T as Todos

    N->>S: proposeTest(alvo, dificuldade, elemento)
    S->>J: broadcast: test_proposed
    Note right of J: UI calcula dados localmente<br/>(pontos de elemento secretos)
    J->>J: Rola dados no cliente
    J->>S: declareResult(resultado, sucesso)
    S->>T: broadcast: test_result
    Note right of T: Exibe resultado público<br/>sem revelar qtd de dados
```

### Fluxo de Combate

```
1. Atacante seleciona alvo → "Atacar"
2. Atacante rola Fogo (secreto) → resultado armazenado
3. Defensor rola Terra (secreto) → resultado armazenado
4. Sistema compara → broadcast do resultado
5. Se sucesso: Defensor rola Gravidade (2d6)
6. Atacante escolhe Estado a aplicar
7. Estado adicionado à ficha do defensor → broadcast
```

---

## Componentes Principais a Implementar/Refatorar

### Novos Hooks

| Hook | Propósito |
|------|-----------|
| `useAuth` | Gerenciamento de autenticação |
| `useCampaign` | CRUD e estado da campanha |
| `useRealtime` | Subscrição e eventos em tempo real |
| `useCharacter` | Dados e ações do personagem |
| `useDice` | Lógica de rolagem de dados |
| `useTest` | Fluxo de teste de dificuldade |
| `useCombat` | Fluxo de combate automatizado |

### Stores (Zustand)

| Store | Propósito |
|-------|-----------|
| `userStore` | Perfil e sessão do usuário |
| `campaignStore` | Estado da campanha atual |
| `gameStore` | Estado da sala de jogo (turno, cena, etc.) |
| `uiStore` | Estados de modais, notificações, etc. |

---

## Plano de Verificação

### Testes Automatizados

1. **Unitários**: Funções de cálculo (elementos, progresso)
2. **Integração**: Hooks e serviços com Supabase mockado
3. **E2E (Playwright)**: Fluxos críticos (login, criar campanha, entrar em campanha)

### Testes de Segurança RLS

```sql
-- Script de teste para cada política
SET ROLE authenticated;
SET request.jwt.claims = '{"sub": "user-uuid-here"}';

-- Tentar acessar dados de outro usuário (deve falhar)
SELECT * FROM characters WHERE user_id != auth.uid();
```

### Sessão de Jogo Completa

1. Criar 4 contas de teste
2. Um cria campanha, outros 3 entram via código
3. Executar fluxo completo de criação de mundo
4. Criar personagens
5. Jogar cena com teste de dificuldade e combate
6. Verificar sincronização em todos os clientes

---

## Estimativa de Esforço

| Marco | Complexidade | Dependências |
|-------|--------------|--------------|
| Marco 1: Jogador Solo | Média | Nenhuma |
| Marco 2: Multiplayer | Alta | Marco 1 |
| Marco 3: Criação Colaborativa | Alta | Marco 2 |
| Marco 4: Sala de Jogo | Média | Marco 3 |
| Marco 5: Interatividade | Alta | Marco 4 |
| Marco 6: Mecânicas Avançadas | Muito Alta | Marco 5 |
| Marco 7: Polimento | Média | Marco 6 |

---

## Riscos e Mitigações

> [!WARNING]
> ### Risco 1: Vazamento de Dados Secretos
> A implementação incorreta de RLS pode vazar segredos/objetivos/elementos.
> 
> **Mitigação**: Testes automatizados de RLS + auditorias manuais antes de cada marco.

> [!WARNING]
> ### Risco 2: Latência em Tempo Real
> Sincronização lenta pode quebrar a experiência de jogo.
> 
> **Mitigação**: Otimistic UI updates + indicadores de "sincronizando".

> [!CAUTION]
> ### Risco 3: Complexidade das Mecânicas
> Os fluxos de combate e teste são complexos e envolvem múltiplos clientes.
> 
> **Mitigação**: Implementar com máquina de estados bem definida + logging extensivo.

---

## Conclusão

Esta proposta estabelece um caminho claro para transformar o protótipo do Arcana Hub em uma aplicação completa e funcional. A implementação seguirá uma abordagem incremental, com cada marco construindo sobre o anterior e validando a integridade do sistema antes de avançar.

O foco principal está em:
1. **Segurança dos dados secretos** (RLS robusto)
2. **Sincronização em tempo real** (experiência fluida)
3. **Automação de mecânicas** (reduzir carga cognitiva dos jogadores)
4. **UI/UX imersiva** (atmosfera esotérica do jogo)

A implementação deve ser feita de forma iterativa, testando exaustivamente cada funcionalidade antes de prosseguir para a próxima.
