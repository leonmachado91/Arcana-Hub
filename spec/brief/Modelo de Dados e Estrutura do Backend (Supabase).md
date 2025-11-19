# Modelo de Dados e Estrutura do Backend (Supabase)

### **1.0 Introdução**

Este documento detalha a arquitetura do banco de dados para a aplicação Arcana Hub. A estrutura aqui definida é projetada para ser implementada no Supabase, utilizando um banco de dados relacional PostgreSQL. O modelo de dados é o alicerce que suportará todas as funcionalidades da aplicação, desde a persistência de campanhas até a sincronização de eventos em tempo real e a crucial implementação da lógica de privacidade e visibilidade de dados.

A filosofia por trás deste modelo é a normalização, garantindo a integridade dos dados, evitando redundâncias e permitindo consultas eficientes. A presença de identificadores de usuário (`user_id`) em quase todas as tabelas dinâmicas é intencional e fundamental, pois servirá como a base para a aplicação das políticas de segurança a nível de linha (Row Level Security - RLS).

### **2.0 Diagrama de Entidade-Relacionamento (Conceitual)**

- **`users`** (1) ---< (M) **`campaign_players`** (M) >--- (1) **`campaigns`**
- **`users`** (1) --- (1) **`characters`**
- **`campaigns`** (1) ---< (M) **`characters`**
- **`campaigns`** (1) ---< (M) **`campaign_declarations`**
- **`characters`** (1) ---< (M) **`character_advantages`** (M) >--- (1) **`static_advantages`**
- **`characters`** (1) ---< (M) **`character_disadvantages`** (M) >--- (1) **`static_disadvantages`**
- **`characters`** (1) ---< (M) **`active_states`**

### **3.0 Estrutura das Tabelas**

A seguir, a definição detalhada de cada tabela no banco de dados.

---

**3.1. Tabelas de Entidades Principais**

**Tabela: `users`**

- **Propósito:** Armazena as informações de perfil de cada jogador registrado. Esta tabela complementa a tabela `auth.users` nativa do Supabase.
- **Colunas:**
    - `id` (UUID, Chave Primária): Chave estrangeira que referencia `auth.users.id`.
    - `username` (TEXT, NOT NULL): O nome de exibição escolhido pelo jogador.
    - `avatar_url` (TEXT): A URL para a imagem de perfil do jogador, hospedada no Supabase Storage.
    - `created_at` (TIMESTAMPTZ): Data e hora de criação do perfil.

**Tabela: `campaigns`**

- **Propósito:** Armazena os dados centrais de cada sessão de jogo. É a entidade "mãe" que une jogadores, personagens e o estado do jogo.
- **Colunas:**
    - `id` (UUID, Chave Primária): Identificador único da campanha.
    - `host_user_id` (UUID, Chave Estrangeira -> `users.id`): O ID do usuário que criou a campanha.
    - `name` (TEXT, NOT NULL): O nome da campanha (ex: "A Sombra de Crimson Peak").
    - `invite_code` (TEXT, UNIQUE, NOT NULL): O código alfanumérico simples usado para convidar jogadores.
    - `status` (TEXT, NOT NULL, DEFAULT: 'creating'): O estado atual da campanha (ex: `creating`, `in_progress`, `archived`).
    - `world_genre` (TEXT): Parâmetro do mundo "Gênero".
    - `world_adjective` (TEXT): Parâmetro do mundo "Adjetivo".
    - `world_location` (TEXT): Parâmetro do mundo "Local".
    - `world_era` (TEXT): Parâmetro do mundo "Época".
    - `current_scene` (INTEGER, DEFAULT: 1): O número da cena atual.
    - `current_narrator_id` (UUID, Chave Estrangeira -> `users.id`): O ID do jogador que é o narrador da cena atual.
    - `created_at` (TIMESTAMPTZ): Data de criação da campanha.

**Tabela: `characters`**

- **Propósito:** Armazena todos os dados da ficha de personagem de um jogador dentro de uma campanha específica. Esta tabela conterá tanto dados públicos quanto secretos.
- **Colunas:**
    - `id` (UUID, Chave Primária): Identificador único do personagem.
    - `user_id` (UUID, Chave Estrangeira -> `users.id`): O jogador que controla este personagem.
    - `campaign_id` (UUID, Chave Estrangeira -> `campaigns.id`): A campanha à qual este personagem pertence.
    - `name` (TEXT, NOT NULL): Nome do personagem.
    - `image_url` (TEXT): URL para a imagem de perfil do personagem.
    - `age` (INTEGER): Idade do personagem.
    - `physical_description` (TEXT): Descrição física do personagem.
    - `personality_traits` (TEXT[]): Um array de textos para os traços de personalidade.
    - `backstory` (TEXT): A história de fundo do personagem (secreto).
    - `secret` (TEXT): O Segredo atribuído ao personagem (altamente secreto).
    - `objective` (TEXT): O Objetivo Principal do personagem (altamente secreto).
    - `progress_track` (INTEGER, DEFAULT: 0): O número de "traços" marcados na Trilha de Progresso (público).

---

**3.2. Tabelas de Junção (Relacionamentos)**

**Tabela: `campaign_players`**

- **Propósito:** Tabela de junção que estabelece a relação muitos-para-muitos entre `users` e `campaigns`, definindo quais jogadores participam de quais campanhas.
- **Colunas:**
    - `user_id` (UUID, Chave Primária, Chave Estrangeira -> `users.id`)
    - `campaign_id` (UUID, Chave Primária, Chave Estrangeira -> `campaigns.id`)
    - `narration_order` (INTEGER): A posição na ordem cíclica de narração (ex: 1, 2, 3, 4).
    - `joined_at` (TIMESTAMPTZ): Data e hora em que o jogador entrou na campanha.

**Tabela: `character_advantages`**

- **Propósito:** Liga um personagem a uma ou mais vantagens da lista estática.
- **Colunas:**
    - `character_id` (UUID, Chave Primária, Chave Estrangeira -> `characters.id`)
    - `advantage_id` (INTEGER, Chave Primária, Chave Estrangeira -> `static_advantages.id`)

**Tabela: `character_disadvantages`**

- **Propósito:** Liga um personagem a uma ou mais desvantagens da lista estática.
- **Colunas:**
    - `character_id` (UUID, Chave Primária, Chave Estrangeira -> `characters.id`)
    - `disadvantage_id` (INTEGER, Chave Primária, Chave Estrangeira -> `static_disadvantages.id`)

---

**3.3. Tabelas de Estado e Dinâmica de Jogo**

**Tabela: `campaign_declarations`**

- **Propósito:** Armazena as declarações sobre o mundo feitas pelos jogadores durante a fase de criação.
- **Colunas:**
    - `id` (SERIAL, Chave Primária)
    - `campaign_id` (UUID, Chave Estrangeira -> `campaigns.id`)
    - `author_user_id` (UUID, Chave Estrangeira -> `users.id`)
    - `declaration_text` (TEXT, NOT NULL)

**Tabela: `active_states`**

- **Propósito:** Registra os estados (condições) que estão atualmente ativos em um personagem.
- **Colunas:**
    - `id` (UUID, Chave Primária)
    - `character_id` (UUID, Chave Estrangeira -> `characters.id`)
    - `state_id` (INTEGER, Chave Estrangeira -> `static_states.id`)
    - `intensity` (TEXT, NOT NULL): O nível atual do estado ('Leve', 'Moderado', 'Grave').
    - `applied_at_turn` (INTEGER): O turno em que o estado foi aplicado (para controle de duração).

**Tabela: `current_scene_tarot`**

- **Propósito:** Armazena as quatro cartas de tarô que foram tiradas e estão ativas para a cena atual de uma campanha. Esta tabela terá no máximo uma linha por campanha ativa.
- **Colunas:**
    - `campaign_id` (UUID, Chave Primária, Chave Estrangeira -> `campaigns.id`)
    - `verb_card_id` (INTEGER, Chave Estrangeira -> `static_tarot_cards.id`)
    - `theme_card_id` (INTEGER, Chave Estrangeira -> `static_tarot_cards.id`)
    - `adjective_card_id` (INTEGER, Chave Estrangeira -> `static_tarot_cards.id`)
    - `emotion_card_id` (INTEGER, Chave Estrangeira -> `static_tarot_cards.id`)

---

**3.4. Tabelas Estáticas (Dados do Jogo)**

Estas tabelas contêm os dados base do sistema Arcana RPG e raramente serão alteradas. Elas servirão como fonte para popular as opções na interface do usuário.

**Tabela: `static_advantages`**

- **Propósito:** Catálogo de todas as Vantagens disponíveis no jogo.
- **Colunas:**
    - `id` (SERIAL, Chave Primária)
    - `name` (TEXT, NOT NULL)
    - `description` (TEXT, NOT NULL)
    - `element` (TEXT, NOT NULL): O elemento associado ('Fogo', 'Água', 'Ar', 'Terra').

**Tabela: `static_disadvantages`**

- **Propósito:** Catálogo de todas as Desvantagens disponíveis no jogo.
- **Colunas:**
    - `id` (SERIAL, Chave Primária)
    - `name` (TEXT, NOT NULL)
    - `description` (TEXT, NOT NULL)

**Tabela: `static_states`**

- **Propósito:** Catálogo de todos os Estados possíveis, suas categorias e descrições de efeito.
- **Colunas:**
    - `id` (SERIAL, Chave Primária)
    - `name` (TEXT, NOT NULL)
    - `category` (TEXT): (ex: 'Físico', 'Mental')
    - `sub_category` (TEXT): (ex: 'Ferido/Lesionado', 'Amedrontado')
    - `description_leve` (TEXT)
    - `description_moderado` (TEXT)
    - `description_grave` (TEXT)

**Tabela: `static_tarot_cards`**

- **Propósito:** Contém todas as palavras de todos os quatro baralhos de Tarô.
- **Colunas:**
    - `id` (SERIAL, Chave Primária)
    - `deck_type` (TEXT, NOT NULL): ('Verbo', 'Tema', 'Adjetivo', 'Emoção').
    - `word` (TEXT, NOT NULL): A palavra na carta.