# Tarefas de Implementação - Arcana Hub

Este documento contém a lista completa de tarefas atômicas para implementar o Arcana Hub, organizadas por marco conforme o roadmap.

---

## Marco 1: A Experiência de um Jogador (O Esqueleto)

### 1.1 Schema do Banco de Dados - Extensão

- [ ] Criar migration para adicionar campo `invite_code` à tabela `campaigns`
- [ ] Criar migration para adicionar campos de status à tabela `campaigns` (`status`, `current_scene`, `current_narrator_id`)
- [ ] Criar migration para adicionar campos de mundo à tabela `campaigns` (`world_genre`, `world_adjective`, `world_location`, `world_era`)
- [ ] Criar tabela `characters` com todos os campos públicos e secretos
- [ ] Criar tabela `static_advantages` com o catálogo de vantagens
- [ ] Criar tabela `static_disadvantages` com o catálogo de desvantagens
- [ ] Criar tabela `character_advantages` (junção personagem-vantagem)
- [ ] Criar tabela `character_disadvantages` (junção personagem-desvantagem)
- [ ] Popular tabelas estáticas com dados do sistema Arcana RPG

### 1.2 Funções Auxiliares RLS

- [ ] Criar função `is_campaign_member(campaign_id)`
- [ ] Criar função `is_campaign_host(campaign_id)`
- [ ] Criar função `is_character_owner(character_id)`

### 1.3 Políticas RLS - Marco 1

- [ ] Criar política: "Usuários podem ler qualquer perfil público"
- [ ] Criar política: "Usuários podem atualizar seu próprio perfil"
- [ ] Criar política: "Usuários autenticados podem criar campanhas"
- [ ] Criar política: "Usuários podem ler campanhas onde são host"
- [ ] Criar política: "Hosts podem atualizar suas campanhas"
- [ ] Criar política: "Usuários podem criar personagens para si mesmos"
- [ ] Criar política: "Usuários podem ler e escrever em seus próprios personagens"
- [ ] Criar política: "Usuários podem gerenciar suas próprias vantagens"
- [ ] Criar política: "Usuários podem gerenciar suas próprias desvantagens"

### 1.4 Autenticação e Perfil

- [ ] Criar serviço `authService.ts` com funções de signup, login, logout
- [ ] Criar hook `useAuth` para gerenciar estado de autenticação
- [ ] Refatorar componente `profile-setup.tsx` para conectar ao Supabase Auth
- [ ] Implementar upload de avatar para Supabase Storage
- [ ] Criar bucket público `avatars` no Supabase Storage
- [ ] Implementar lógica de verificação de sessão existente
- [ ] Criar redirect automático para menu quando autenticado
- [ ] Criar redirect para login quando não autenticado

### 1.5 Gestão de Campanhas (Solo)

- [ ] Criar serviço `campaignService.ts` com CRUD de campanhas
- [ ] Criar hook `useCampaign` para operações de campanha
- [ ] Refatorar componente `main-menu.tsx` para listar campanhas reais do usuário
- [ ] Implementar formulário de criação de campanha com geração de `invite_code`
- [ ] Implementar auto-adição do host à campanha recém-criada
- [ ] Criar página `app/(app)/campaign/new/page.tsx`
- [ ] Implementar navegação do menu para campanhas existentes

### 1.6 Criação de Personagem (Solo)

- [ ] Criar serviço `characterService.ts` com CRUD de personagens
- [ ] Criar hook `useCharacter` para operações de personagem
- [ ] Refatorar componente `character-creation.tsx` para buscar vantagens/desvantagens do DB
- [ ] Implementar lógica de validação "1 Desvantagem = +1 Vantagem"
- [ ] Implementar cálculo automático de Pontos de Elementos
- [ ] Criar função para salvar personagem completo no Supabase
- [ ] Implementar upload de imagem de personagem para Storage
- [ ] Criar bucket `character-images` no Supabase Storage
- [ ] Conectar submit final ao Supabase para persistir personagem

### 1.7 Estrutura de Rotas

- [ ] Criar grupo de rotas `(auth)` para login/signup
- [ ] Criar grupo de rotas `(app)` para área logada
- [ ] Configurar middleware de proteção de rotas
- [ ] Criar página `app/(auth)/login/page.tsx`
- [ ] Criar página `app/(auth)/signup/page.tsx`
- [ ] Criar página `app/(app)/menu/page.tsx`
- [ ] Criar página `app/(app)/profile/page.tsx`

---

## Marco 2: A Conexão Multiplayer (O Coração Social)

### 2.1 Schema do Banco de Dados - Multiplayer

- [ ] Criar tabela `campaign_players` (junção usuário-campanha)
- [ ] Adicionar campo `narration_order` à tabela `campaign_players`

### 2.2 Políticas RLS - Multiplayer

- [ ] Criar política: "Membros podem ler dados públicos da campanha"
- [ ] Criar política: "Usuários podem se adicionar a campanhas via código"
- [ ] Criar política: "Jogadores podem se remover de campanhas"
- [ ] Criar política: "Hosts podem remover outros jogadores"
- [ ] Criar política: "Membros podem ver lista de jogadores da campanha"

### 2.3 Sistema de Convite

- [ ] Criar função para validar `invite_code` existente
- [ ] Criar UI para "Entrar em uma Campanha" com campo de código
- [ ] Implementar lógica de join: validar código + inserir em `campaign_players`
- [ ] Implementar feedback de erro para código inválido
- [ ] Implementar redirect para sala de espera após join bem-sucedido

### 2.4 Sala de Espera em Tempo Real

- [ ] Criar hook `useRealtime` para gerenciar subscrições
- [ ] Implementar subscrição ao canal da campanha `campaign:{id}`
- [ ] Criar página `app/(app)/campaign/[id]/waiting-room/page.tsx`
- [ ] Refatorar componente `waiting-room.tsx` para usar dados reais
- [ ] Implementar listener para `INSERT` em `campaign_players`
- [ ] Implementar listener para `DELETE` em `campaign_players`
- [ ] Implementar atualização automática da lista de jogadores na UI
- [ ] Implementar botão "Iniciar" visível apenas para o host
- [ ] Implementar validação de mínimo de jogadores para iniciar

### 2.5 Presença Online

- [ ] Implementar Supabase Presence para indicar jogadores online
- [ ] Refatorar componente `presence-indicator.tsx` para usar Realtime Presence
- [ ] Exibir status online/offline ao lado de cada jogador na lista
- [ ] Implementar detecção de desconexão e reconexão

---

## Marco 3: O Ritual da Criação (A Magia Colaborativa)

### 3.1 Schema do Banco de Dados - Criação de Mundo

- [ ] Criar tabela `campaign_declarations`
- [ ] Criar tabela `campaign_secrets` para pool de segredos antes de distribuição
- [ ] Adicionar campo `creation_step` à tabela `campaigns` para rastrear progresso

### 3.2 Políticas RLS - Criação de Mundo

- [ ] Criar política: "Membros podem inserir declarações em suas campanhas"
- [ ] Criar política: "Membros podem ler declarações de suas campanhas"
- [ ] Criar política: "Membros podem inserir segredos (write-only)"
- [ ] Criar política: "Segredos não podem ser lidos por ninguém antes da distribuição"

### 3.3 Fluxo Guiado de Criação

- [ ] Criar página `app/(app)/campaign/[id]/world-creation/page.tsx`
- [ ] Refatorar componente `world-creation.tsx` para fluxo real
- [ ] Implementar RPC `start_world_creation` para sortear tarefas aos jogadores
- [ ] Criar tabela temporária ou campos para armazenar atribuição de tarefas
- [ ] Implementar UI diferenciada para "Jogador Sorteado" vs "Observador"
- [ ] Implementar campo de input para o jogador responsável
- [ ] Implementar status visual "Aguardando [Nome]" para observadores

### 3.4 Escolhas Cegas e Grande Revelação

- [ ] Implementar lógica de submissão que NÃO transmite o valor via Realtime
- [ ] Implementar contador de submissões concluídas
- [ ] Criar Database Trigger que detecta quando 4 parâmetros foram submetidos
- [ ] Implementar broadcast do evento `world.revealed` com os 4 parâmetros
- [ ] Implementar transição visual sincronizada da "Grande Revelação"
- [ ] Implementar delay dramático antes de transicionar para próximo passo

### 3.5 Declarações sobre o Mundo

- [ ] Implementar UI para cada jogador escrever uma declaração
- [ ] Implementar submissão de declarações para `campaign_declarations`
- [ ] Implementar exibição em tempo real das declarações de todos (públicas)
- [ ] Implementar contador de declarações restantes

### 3.6 Segredos de Personagem

- [ ] Implementar UI para escrever segredo (input privado)
- [ ] Implementar submissão de segredos para `campaign_secrets`
- [ ] Implementar lógica de distribuição aleatória (ninguém recebe o próprio)
- [ ] Criar RPC `distribute_secrets` que roda quando todos submeteram
- [ ] Implementar transição para fase de criação de personagem

---

## Marco 4: A Sala de Jogo (O Tabuleiro)

### 4.1 Schema do Banco de Dados - Jogo

- [ ] Criar tabela `static_states` com catálogo de estados
- [ ] Criar tabela `static_tarot_cards` com os 4 baralhos
- [ ] Criar tabela `active_states` para estados ativos em personagens
- [ ] Criar tabela `current_scene_tarot` para cartas da cena atual
- [ ] Adicionar campo `current_turn_player_id` às campanhas
- [ ] Popular tabela `static_states` com dados do sistema
- [ ] Popular tabela `static_tarot_cards` com palavras dos baralhos

### 4.2 Views para Dados Públicos

- [ ] Criar VIEW `public_characters` expondo apenas campos públicos
- [ ] Criar política RLS: "Membros podem ler public_characters da campanha"

### 4.3 Políticas RLS - Sala de Jogo

- [ ] Criar política: "Membros podem ler estados ativos da campanha"
- [ ] Criar política: "Donos podem gerenciar estados de seus personagens"
- [ ] Criar política: "Membros podem ler cartas de tarô da campanha"
- [ ] Criar política: "Narrador pode gerenciar cartas de tarô"

### 4.4 Dashboard Central

- [ ] Criar página `app/(app)/campaign/[id]/play/page.tsx`
- [ ] Refatorar componente `game-room.tsx` para dados reais
- [ ] Implementar hook `useGameState` para estado global do jogo
- [ ] Implementar busca e exibição de informações da cena atual
- [ ] Implementar busca e exibição de cartas de tarô ativas
- [ ] Implementar destaque visual do narrador atual
- [ ] Implementar destaque visual do jogador da vez

### 4.5 Visão Pública dos Personagens

- [ ] Implementar busca de `public_characters` para a campanha
- [ ] Exibir lista de personagens com nome, foto, trilha e estados
- [ ] Implementar cores indicativas de estados (normal, moderado, grave)
- [ ] Implementar listener Realtime para mudanças em `active_states`
- [ ] Implementar listener Realtime para mudanças em `characters.progress_track`

### 4.6 Visão Privada (Ficha do Jogador)

- [ ] Implementar sidebar/drawer com resumo da ficha própria
- [ ] Refatorar componente `character-sheet.tsx` para dados reais
- [ ] Implementar modal de ficha completa com dados secretos
- [ ] Buscar dados completos de `characters` (não da view pública)
- [ ] Exibir vantagens, desvantagens, segredo, objetivo

---

## Marco 5: Interatividade e Ferramentas (As Ações do Jogo)

### 5.1 Gerenciamento de Cena e Turno

- [ ] Implementar botão "Finalizar Cena" (visível apenas para narrador)
- [ ] Criar RPC `end_scene` que incrementa cena e promove próximo narrador
- [ ] Implementar transição visual de troca de cena
- [ ] Implementar botão "Passar Turno" (visível apenas para jogador da vez)
- [ ] Implementar lógica de rotação de turno
- [ ] Implementar broadcast de `turn.changed`

### 5.2 Oráculo do Tarô

- [ ] Refatorar componente `tarot-draw-modal.tsx` para funcionalidade real
- [ ] Implementar lógica de sorteio de 4 cartas (uma de cada baralho)
- [ ] Criar RPC `draw_tarot_cards` que persiste em `current_scene_tarot`
- [ ] Implementar animação de revelação das cartas
- [ ] Garantir que Realtime transmita as novas cartas para todos

### 5.3 Rolagem de Dados Simples

- [ ] Refatorar componente `dice-animation.tsx` para animação funcional
- [ ] Implementar componente de modal de rolagem de dados genérica
- [ ] Implementar broadcast de `dice.rolled` para animação sincronizada
- [ ] Implementar log de rolagens visível para todos

### 5.4 Gestão de Ficha

- [ ] Refatorar componente `state-modal.tsx` para funcionalidade real
- [ ] Implementar UI para jogador adicionar estado a si mesmo
- [ ] Implementar UI para jogador remover estado de si mesmo
- [ ] Conectar operações de estado ao Supabase
- [ ] Refatorar componente `progress-modal.tsx` para funcionalidade real
- [ ] Implementar UI para atualizar Trilha de Progresso
- [ ] Implementar lógica de níveis de dificuldade (Problemático, Perigoso, etc.)
- [ ] Conectar atualização de progresso ao Supabase

---

## Marco 6: Mecânicas Avançadas (A Automação Inteligente)

### 6.1 Teste de Dificuldade Guiado

- [ ] Criar hook `useTest` para gerenciar fluxo de teste
- [ ] Refatorar componente `test-modal.tsx` para fluxo completo
- [ ] Implementar UI do narrador para propor teste (alvo, elemento, dificuldade, mod)
- [ ] Criar RPC `propose_test` que envia broadcast privado ao alvo
- [ ] Implementar recebimento de notificação de teste pelo jogador alvo
- [ ] Implementar cálculo local de quantidade de dados (pontos de elemento)
- [ ] Implementar rolagem de dados no cliente do alvo
- [ ] Implementar cálculo de resultado final (rolagem + modificadores)
- [ ] Implementar exibição detalhada do resultado para o jogador
- [ ] Criar RPC `declare_test_result` que faz broadcast público
- [ ] Implementar exibição do resultado público para todos (sem qtd de dados)
- [ ] Testes de segurança: garantir que elementos nunca vazem

### 6.2 Fluxo de Combate Guiado

- [ ] Criar tabela temporária `combat_turns` para armazenar rolagens
- [ ] Criar hook `useCombat` para gerenciar fluxo de combate
- [ ] Refatorar componente `combat-modal.tsx` para fluxo completo
- [ ] Implementar UI de iniciação de combate (selecionar alvo)
- [ ] Implementar notificação ao atacante para rolar Fogo
- [ ] Implementar rolagem de Fogo e armazenamento temporário
- [ ] Implementar notificação ao defensor para rolar Terra
- [ ] Implementar rolagem de Terra e armazenamento temporário
- [ ] Criar Database Function para comparar resultados
- [ ] Implementar broadcast de resultado do conflito
- [ ] Implementar UI de resultado (sucesso/falha/empate)

### 6.3 Resolução de Dano

- [ ] Implementar notificação ao defensor para rolar Gravidade (2d6)
- [ ] Implementar lógica de determinação de intensidade:
  - [ ] 6-6: Sem dano, -1 próxima defesa
  - [ ] Diferentes: Leve
  - [ ] Iguais (exceto 1,6): Moderado
  - [ ] 1-1: Grave
- [ ] Implementar UI para atacante escolher Estado a aplicar
- [ ] Buscar lista de estados de `static_states`
- [ ] Implementar inserção do estado em `active_states`
- [ ] Garantir broadcast da mudança de estado

### 6.4 NPCs em Combate

- [ ] Refatorar componente `npc-modal.tsx` para funcionalidade real
- [ ] Implementar lógica para narrador receber notificações de NPCs
- [ ] Implementar rolagens de NPC pelo narrador
- [ ] Implementar criação rápida de NPC com pontos de elementos

### 6.5 Gestão de Estados e Duração

- [ ] Adicionar campo `applied_at_turn` em `active_states`
- [ ] Implementar contador visual de turnos para estados Leves
- [ ] Implementar notificação periódica (3 turnos) para estados Moderados
- [ ] Implementar botão de remoção manual para estados Leves
- [ ] Implementar modal de teste de recuperação para Moderados
- [ ] Implementar lógica de escalação/redução de intensidade

---

## Marco 7: Polimento e Lançamento (A Finalização)

### 7.1 UI/UX e Polimento Visual

- [ ] Revisar aplicação completa para consistência com diretrizes de UI
- [ ] Verificar paleta de cores (fundo escuro, laranja primário, etc.)
- [ ] Verificar tipografia (serifada para títulos, sans-serif para corpo)
- [ ] Implementar todas as micro-interações (hover, active, etc.)
- [ ] Implementar animações de transição entre telas
- [ ] Implementar animação de rolagem de dados
- [ ] Implementar destaque visual para eventos Realtime (piscar, highlight)
- [ ] Garantir design responsivo em diferentes tamanhos de celular
- [ ] Verificar acessibilidade (contraste, aria-labels, alt texts)

### 7.2 Sistema de Notificações

- [ ] Refatorar componente `notification-system.tsx` para funcionalidade real
- [ ] Implementar toasts para eventos importantes
- [ ] Implementar feedback visual de "sincronizando"
- [ ] Implementar indicador de "offline" quando conexão cair

### 7.3 Reconexão e Resiliência

- [ ] Implementar detecção de perda de conexão
- [ ] Desabilitar ações de escrita quando offline
- [ ] Implementar busca de reconciliação ao reconectar
- [ ] Garantir que estado local se sincronize com DB após reconexão

### 7.4 Testes e Correção de Bugs

- [ ] Escrever testes unitários para funções de cálculo de elementos
- [ ] Escrever testes unitários para funções de cálculo de progresso
- [ ] Escrever testes de integração para hooks principais
- [ ] Escrever testes E2E para fluxo de login/signup
- [ ] Escrever testes E2E para criar e entrar em campanha
- [ ] Realizar sessão de jogo completa com grupo de teste
- [ ] Documentar e corrigir todos os bugs encontrados
- [ ] Testar cenário de jogador perdendo conexão e voltando
- [ ] Testar cenário de host perdendo conexão

### 7.5 Scripts de Teste de RLS

- [ ] Criar script SQL para testar políticas de `profiles`
- [ ] Criar script SQL para testar políticas de `campaigns`
- [ ] Criar script SQL para testar políticas de `campaign_players`
- [ ] Criar script SQL para testar políticas de `characters`
- [ ] Criar script SQL para testar políticas de `character_advantages`
- [ ] Criar script SQL para testar políticas de `active_states`
- [ ] Executar todos os scripts e documentar resultados

### 7.6 Preparação para Lançamento

- [ ] Configurar variáveis de ambiente de produção
- [ ] Configurar build de produção do Next.js
- [ ] Fazer deploy do frontend na Vercel
- [ ] Verificar conexão com Supabase em produção
- [ ] Testar fluxo completo em ambiente de produção
- [ ] Compartilhar link com grupo de amigos

---

## Resumo de Contagem

| Marco | Total de Tarefas |
|-------|------------------|
| Marco 1 | 47 tarefas |
| Marco 2 | 24 tarefas |
| Marco 3 | 26 tarefas |
| Marco 4 | 28 tarefas |
| Marco 5 | 24 tarefas |
| Marco 6 | 36 tarefas |
| Marco 7 | 33 tarefas |
| **TOTAL** | **218 tarefas** |

---

> [!IMPORTANT]
> As tarefas devem ser executadas **em ordem de marco**. Cada marco depende da conclusão do anterior. Dentro de cada marco, priorize as tarefas de schema/RLS antes das tarefas de frontend.
