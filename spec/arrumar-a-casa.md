# Marco 0.5 - Arrumar a Casa

## Objetivo

Refatorar a base de código do protótipo para estabelecer uma arquitetura sólida antes de implementar as funcionalidades dos Marcos 1-7. Este trabalho preparatório vai economizar tempo e evitar dívida técnica durante a implementação.

---

## Diagnóstico do Estado Atual

### Problemas Identificados

| Categoria | Problema | Impacto |
|-----------|----------|---------|
| **Arquitetura** | Navegação via `useState` em vez de App Router | Sem URLs, sem deep linking, sem SEO |
| **Arquitetura** | Tudo em uma única página (`page.tsx`) | Impossível usar middleware, layouts, loading states |
| **Estilização** | Cores hardcoded (`bg-[#0A0A0A]`, `text-[#FFA500]`) | Difícil manutenção, sem consistência |
| **Estilização** | CSS Variables do shadcn não customizadas | Não segue o Design System do Arcana |
| **Componentização** | Componentes monolíticos (400-500 linhas) | Difícil testar, manter e reutilizar |
| **Tipagem** | Uso de `any` (`userData?: any`) | Sem type safety, bugs silenciosos |
| **Estado** | Muitos `useState` locais | Prop drilling, estado não compartilhável |
| **Serviços** | Nenhuma abstração para backend | Lógica de API misturada com UI |

### Estrutura Atual

```
app/
└── page.tsx           ← Tudo aqui (navegação manual)

components/
├── arcana/            ← 19 componentes (muitos monolíticos)
└── ui/                ← shadcn/ui (OK)

lib/
├── supabase/          ← Configuração básica (OK)
└── utils.ts           ← Apenas cn() (OK)
```

---

## Proposta de Refatoração

### 1. Migrar para App Router Real

Criar estrutura de rotas que represente os fluxos reais da aplicação:

```
app/
├── (auth)/                    ← Grupo: páginas públicas
│   ├── layout.tsx             ← Layout sem navbar
│   ├── login/page.tsx
│   └── signup/page.tsx
├── (app)/                     ← Grupo: páginas protegidas
│   ├── layout.tsx             ← Layout com navbar/sidebar
│   ├── menu/page.tsx
│   ├── profile/page.tsx
│   └── campaign/
│       ├── new/page.tsx
│       └── [id]/
│           ├── waiting-room/page.tsx
│           ├── world-creation/page.tsx
│           ├── character-creation/page.tsx
│           └── play/page.tsx
└── layout.tsx                 ← Root layout (providers)
```

### 2. Criar Design System com CSS Variables

Customizar o `globals.css` com as cores do Arcana:

```css
:root {
  /* Cores Base - Arcana */
  --arcana-bg-primary: #0A0A0A;
  --arcana-bg-secondary: #1A1A1A;
  --arcana-bg-tertiary: #252525;
  
  /* Cores de Texto */
  --arcana-text-primary: #FDF6E3;
  --arcana-text-secondary: #C4B5A0;
  --arcana-text-muted: #666666;
  
  /* Cor de Ação */
  --arcana-accent: #FFA500;
  --arcana-accent-hover: #E69500;
  
  /* Elementos */
  --arcana-fire: #F97316;
  --arcana-water: #3B82F6;
  --arcana-air: #9CA3AF;
  --arcana-earth: #16A34A;
  
  /* Estados */
  --arcana-state-leve: #3B82F6;
  --arcana-state-moderado: #FFC700;
  --arcana-state-grave: #E53935;
  
  /* Bordas */
  --arcana-border: #333333;
}
```

### 3. Criar Estrutura de Types

```
lib/
└── types/
    ├── index.ts           ← Re-exports
    ├── user.types.ts      ← Profile, User
    ├── campaign.types.ts  ← Campaign, CampaignPlayer
    ├── character.types.ts ← Character, Advantage, Disadvantage
    ├── game.types.ts      ← Scene, Turn, TarotCard
    └── ui.types.ts        ← Screen, ModalState, etc.
```

### 4. Configurar Zustand para Estado Global

```
lib/
└── stores/
    ├── index.ts
    ├── userStore.ts       ← Sessão, perfil
    ├── uiStore.ts         ← Modais, toasts, loading
    └── gameStore.ts       ← Estado da partida (preparado para realtime)
```

### 5. Criar Estrutura de Serviços

```
lib/
└── services/
    ├── index.ts
    ├── authService.ts     ← Login, logout, sessão
    ├── campaignService.ts ← CRUD campanhas
    ├── characterService.ts← CRUD personagens
    └── storageService.ts  ← Upload de imagens
```

### 6. Criar Estrutura de Hooks

```
hooks/
├── index.ts
├── useAuth.ts            ← Estado de autenticação
├── useSupabase.ts        ← Cliente Supabase
└── useToast.ts           ← Notificações (já existe no shadcn)
```

### 7. Quebrar Componentes Grandes

#### GameRoom (~500 linhas) → Componentes menores:

```
components/arcana/game-room/
├── index.tsx             ← Orquestrador principal
├── GameHeader.tsx        ← Cabeçalho (cena, narrador, turno)
├── TarotDisplay.tsx      ← Cards de tarô da cena
├── PlayerCard.tsx        ← Card individual de jogador
├── PlayerGrid.tsx        ← Grid de jogadores
├── ActionBar.tsx         ← Botões de ação
├── GameMenu.tsx          ← Menu dropdown
└── TurnIndicator.tsx     ← Indicador de turno
```

#### CharacterCreation (~380 linhas) → Componentes menores:

```
components/arcana/character-creation/
├── index.tsx             ← Orquestrador com steps
├── SecretReveal.tsx      ← Step 1
├── BasicInfoForm.tsx     ← Step 2
├── BackgroundForm.tsx    ← Step 3
├── TraitsManager.tsx     ← Gerenciador de traços
├── AdvantagesForm.tsx    ← Step 4 (vantagens)
├── DisadvantagesForm.tsx ← Step 4 (desvantagens)
└── ElementPoints.tsx     ← Display de pontos
```

---

## Tarefas de Refatoração

### Fase 1: Estrutura de Pastas e Types ✅

- [x] Criar pasta `lib/types/`
- [x] Criar arquivo `lib/types/user.types.ts` com interfaces `User`, `Profile`
- [x] Criar arquivo `lib/types/campaign.types.ts` com interfaces `Campaign`, `CampaignPlayer`
- [x] Criar arquivo `lib/types/character.types.ts` com interfaces `Character`, `Advantage`, `Disadvantage`, `ElementPoints`
- [x] Criar arquivo `lib/types/game.types.ts` com interfaces `Scene`, `Turn`, `TarotCard`, `ActiveState`
- [x] Criar arquivo `lib/types/ui.types.ts` com types `Screen`, `ModalState`
- [x] Criar arquivo `lib/types/index.ts` com re-exports

### Fase 2: Design System (CSS) ✅

- [x] Adicionar variáveis CSS customizadas do Arcana em `globals.css`
- [x] Mapear variáveis do shadcn para as cores do Arcana
- [x] Criar classes utilitárias para cores de elementos (fogo, água, ar, terra)
- [x] Criar classes utilitárias para estados (leve, moderado, grave)
- [x] Documentar paleta de cores em comentários no CSS

### Fase 3: Estrutura de Rotas (App Router) ✅

- [x] Criar grupo de rotas `app/(auth)/` para páginas públicas
- [x] Criar `app/(auth)/layout.tsx` com layout simples (sem navbar)
- [x] Criar `app/(auth)/login/page.tsx` movendo lógica do `LandingPage` + `ProfileSetup`
- [x] Criar grupo de rotas `app/(app)/` para páginas protegidas
- [x] Criar `app/(app)/layout.tsx` com layout da aplicação
- [x] Criar `app/(app)/menu/page.tsx` movendo lógica do `MainMenu`
- [x] Criar `app/(app)/profile/page.tsx` para edição de perfil
- [x] Criar `app/(app)/campaign/new/page.tsx` movendo lógica do `CampaignSetup`
- [x] Criar `app/(app)/campaign/[id]/waiting-room/page.tsx`
- [x] Criar `app/(app)/campaign/[id]/world-creation/page.tsx`
- [x] Criar `app/(app)/campaign/[id]/character-creation/page.tsx`
- [x] Criar `app/(app)/campaign/[id]/play/page.tsx`
- [x] Atualizar `middleware.ts` para proteger rotas `(app)`
- [x] Remover navegação manual do `app/page.tsx` antigo
- [x] Criar redirect no `app/page.tsx` para `/login` ou `/menu`

### Fase 4: Stores (Zustand) ✅

- [x] Instalar Zustand: `pnpm add zustand`
- [x] Criar pasta `lib/stores/`
- [x] Criar `lib/stores/userStore.ts` com estado do usuário/sessão
- [x] Criar `lib/stores/uiStore.ts` com estado de modais, loading, toasts
- [x] Criar `lib/stores/gameStore.ts` (estrutura básica, preparado para realtime)
- [x] Criar `lib/stores/index.ts` com re-exports

### Fase 5: Estrutura de Serviços (Preparação) ✅

- [x] Criar pasta `lib/services/`
- [x] Criar `lib/services/authService.ts` com funções stub (login, logout, getSession)
- [x] Criar `lib/services/campaignService.ts` com funções stub (create, get, list, join)
- [x] Criar `lib/services/characterService.ts` com funções stub (create, get, update)
- [x] Criar `lib/services/storageService.ts` com funções stub (uploadAvatar, uploadCharacterImage)
- [x] Criar `lib/services/index.ts` com re-exports

### Fase 6: Hooks Base ✅

- [x] Mover hooks existentes para nova estrutura se necessário
- [x] Criar `hooks/useAuth.ts` (wrapper do userStore + lógica de sessão)
- [x] Criar `hooks/index.ts` com re-exports

### Fase 7: Refatorar GameRoom ✅

- [x] Criar pasta `components/arcana/game-room/`
- [x] Extrair `GameHeader.tsx` (cabeçalho com cena, narrador, botões)
- [x] Extrair `TarotDisplay.tsx` (cards de tarô)
- [x] Extrair `PlayerCard.tsx` (card individual de jogador)
- [x] Extrair `PlayerGrid.tsx` (grid que usa PlayerCard)
- [x] Extrair `ActionBar.tsx` (botões de ação: Estados, Progresso, Teste, etc.)
- [x] Extrair `GameMenu.tsx` (menu dropdown) - incluído no GameHeader
- [x] Extrair `TurnIndicator.tsx` (indicador de vez/aguardando) - incluído no ActionBar
- [x] Refatorar `game-room/index.tsx` para usar componentes extraídos
- [x] Manter compatibilidade: re-exportar de `components/arcana/game-room.tsx`

### Fase 8: Refatorar CharacterCreation ✅

- [x] Criar pasta `components/arcana/character-creation/`
- [x] Extrair `SecretReveal.tsx` (step 1)
- [x] Extrair `BasicInfoForm.tsx` (step 2)
- [x] Extrair `BackgroundForm.tsx` (step 3)
- [x] Extrair `TraitsManager.tsx` - incluído em BackgroundForm
- [x] Extrair `AdvantagesForm.tsx` (seleção de vantagens + desvantagens + elementos)
- [x] Extrair `DisadvantagesForm.tsx` - incluído em AdvantagesForm
- [x] Extrair `ElementPoints.tsx` - incluído em AdvantagesForm
- [x] Refatorar `character-creation/index.tsx` para usar componentes extraídos
- [x] Manter compatibilidade: re-exportar de `components/arcana/character-creation.tsx`

### Fase 9: Refatorar Outros Componentes Grandes ✅

> **Status:** Concluído - todos os componentes refatorados com Design System

- [x] Analisar `main-menu.tsx` (~194 linhas) - cores substituídas
- [x] Analisar `combat-modal.tsx` (~19KB) - cores substituídas
- [x] Analisar `world-creation.tsx` (~13KB) - cores substituídas
- [x] Analisar `character-sheet.tsx` (~12KB) - cores substituídas

### Fase 10: Substituir Cores Hardcoded ✅

- [x] Criar script ou fazer busca/replace para identificar cores hardcoded
- [x] Substituir cores em `main-menu.tsx`
- [x] Substituir cores em `waiting-room.tsx`
- [x] Substituir cores em `landing-page.tsx`
- [x] Substituir cores em `campaign-setup.tsx`
- [x] Substituir cores em `profile-setup.tsx`
- [x] Substituir cores em `world-creation.tsx`
- [x] Novos componentes (game-room/*, character-creation/*) já usam Design System
- [x] Substituir cores em todos os modais:
  - [x] `test-modal.tsx`
  - [x] `state-modal.tsx`
  - [x] `progress-modal.tsx`
  - [x] `npc-modal.tsx`
  - [x] `tarot-draw-modal.tsx`
  - [x] `combat-modal.tsx`
  - [x] `character-sheet.tsx`

### Fase 11: Limpeza e Verificação ✅

- [x] Verificar que todas as páginas navegam corretamente
- [x] Verificar que o build passa sem erros: `pnpm build`
- [x] Corrigir imports de Screen para usar `@/lib/types`
- [x] Corrigir classes Tailwind obsoletas (bg-gradient → bg-linear, flex-shrink → shrink)
- [x] Removemos código morto e substituímos implementações monolíticas (`game-room.tsx`, `character-creation.tsx`)
- [ ] Verificar que não há warnings de TypeScript (pendente: atualizar types Supabase na próxima etapa)
- [ ] Testar fluxo completo manualmente (Aplicação estável e pronta para teste)

---

## Estrutura Final Esperada

```
app/
├── (auth)/
│   ├── layout.tsx
│   └── login/page.tsx
├── (app)/
│   ├── layout.tsx
│   ├── menu/page.tsx
│   ├── profile/page.tsx
│   └── campaign/
│       ├── new/page.tsx
│       └── [id]/
│           ├── waiting-room/page.tsx
│           ├── world-creation/page.tsx
│           ├── character-creation/page.tsx
│           └── play/page.tsx
├── globals.css              ← Com Design Tokens do Arcana
├── layout.tsx
└── page.tsx                 ← Redirect para /login ou /menu

components/
├── arcana/
│   ├── game-room/
│   │   ├── index.tsx
│   │   ├── GameHeader.tsx
│   │   ├── PlayerCard.tsx
│   │   └── ...
│   ├── character-creation/
│   │   ├── index.tsx
│   │   ├── SecretReveal.tsx
│   │   └── ...
│   ├── landing-page.tsx     ← Pode ser removido ou mantido
│   └── ...
└── ui/                      ← shadcn/ui (inalterado)

lib/
├── types/
│   ├── index.ts
│   ├── user.types.ts
│   ├── campaign.types.ts
│   ├── character.types.ts
│   ├── game.types.ts
│   └── ui.types.ts
├── stores/
│   ├── index.ts
│   ├── userStore.ts
│   ├── uiStore.ts
│   └── gameStore.ts
├── services/
│   ├── index.ts
│   ├── authService.ts
│   ├── campaignService.ts
│   ├── characterService.ts
│   └── storageService.ts
├── supabase/
│   ├── client.ts
│   ├── server.ts
│   └── middleware.ts
└── utils.ts

hooks/
├── index.ts
├── useAuth.ts
└── ...
```

---

## Resumo de Contagem

| Fase | Tarefas |
|------|---------|
| Fase 1: Types | 7 |
| Fase 2: CSS | 5 |
| Fase 3: Rotas | 14 |
| Fase 4: Stores | 6 |
| Fase 5: Services | 6 |
| Fase 6: Hooks | 3 |
| Fase 7: GameRoom | 10 |
| Fase 8: CharacterCreation | 10 |
| Fase 9: Outros Componentes | 4 |
| Fase 10: Cores | 8 |
| Fase 11: Limpeza | 6 |
| **TOTAL** | **79 tarefas** |

---

> [!IMPORTANT]
> Este trabalho deve ser concluído **antes** de iniciar o Marco 1 da proposta principal. Após a conclusão, a base estará pronta para receber a implementação das funcionalidades reais com Supabase.

> [!TIP]
> Recomendo executar as fases na ordem apresentada. As primeiras fases (types, CSS, rotas) são fundamentais e as demais dependem delas.
