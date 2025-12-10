# Schema SQL - Arcana Hub

Este documento contém todos os scripts SQL necessários para configurar o banco de dados do Arcana Hub no Supabase. Execute os scripts na ordem apresentada.

---

## 1. Extensão do Schema Existente

### 1.1 Atualizar Tabela `campaigns`

```sql
-- Adicionar campos necessários à tabela campaigns existente
ALTER TABLE public.campaigns
ADD COLUMN IF NOT EXISTS invite_code TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'creating',
ADD COLUMN IF NOT EXISTS creation_step INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS world_genre TEXT,
ADD COLUMN IF NOT EXISTS world_adjective TEXT,
ADD COLUMN IF NOT EXISTS world_location TEXT,
ADD COLUMN IF NOT EXISTS world_era TEXT,
ADD COLUMN IF NOT EXISTS current_scene INTEGER DEFAULT 1,
ADD COLUMN IF NOT EXISTS current_narrator_id UUID REFERENCES public.profiles(id),
ADD COLUMN IF NOT EXISTS current_turn_player_id UUID REFERENCES public.profiles(id);

-- Adicionar constraint de valores válidos para status
ALTER TABLE public.campaigns
ADD CONSTRAINT campaigns_status_check 
CHECK (status IN ('creating', 'world_creation', 'character_creation', 'in_progress', 'paused', 'archived'));

-- Criar função para gerar invite_code único
CREATE OR REPLACE FUNCTION generate_invite_code()
RETURNS TEXT AS $$
DECLARE
  new_code TEXT;
  code_exists BOOLEAN;
BEGIN
  LOOP
    -- Gera código alfanumérico de 6 caracteres
    new_code := upper(substring(md5(random()::text) from 1 for 6));
    -- Verifica se já existe
    SELECT EXISTS(SELECT 1 FROM campaigns WHERE invite_code = new_code) INTO code_exists;
    EXIT WHEN NOT code_exists;
  END LOOP;
  RETURN new_code;
END;
$$ LANGUAGE plpgsql;

-- Trigger para gerar invite_code automaticamente
CREATE OR REPLACE FUNCTION set_invite_code()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.invite_code IS NULL THEN
    NEW.invite_code := generate_invite_code();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_set_invite_code ON campaigns;
CREATE TRIGGER trigger_set_invite_code
  BEFORE INSERT ON campaigns
  FOR EACH ROW
  EXECUTE FUNCTION set_invite_code();
```

---

## 2. Tabelas de Junção

### 2.1 Campaign Players (Usuários em Campanhas)

```sql
-- Tabela de junção entre usuários e campanhas
CREATE TABLE IF NOT EXISTS public.campaign_players (
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  campaign_id BIGINT NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
  narration_order INTEGER,
  joined_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  PRIMARY KEY (user_id, campaign_id)
);

-- Habilitar RLS
ALTER TABLE public.campaign_players ENABLE ROW LEVEL SECURITY;

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_campaign_players_campaign_id ON campaign_players(campaign_id);
CREATE INDEX IF NOT EXISTS idx_campaign_players_user_id ON campaign_players(user_id);
```

---

## 3. Tabelas Estáticas (Dados do Jogo)

### 3.1 Vantagens

```sql
CREATE TABLE IF NOT EXISTS public.static_advantages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  element TEXT NOT NULL CHECK (element IN ('Fogo', 'Água', 'Ar', 'Terra'))
);

-- Dados do sistema Arcana RPG
INSERT INTO public.static_advantages (name, description, element) VALUES
-- Fogo (Ação, Combate, Coragem)
('Combatente', 'Treinado em combate, +1 dado em confrontos físicos', 'Fogo'),
('Corajoso', 'Não recua diante do perigo, +1 dado em situações de medo', 'Fogo'),
('Atlético', 'Corpo treinado para esforço físico intenso', 'Fogo'),
('Agressivo', 'Sempre na ofensiva, bônus em ataques surpresa', 'Fogo'),
('Resistente', 'Suporta mais dano antes de cair', 'Fogo'),

-- Água (Percepção, Intuição, Empatia)
('Perceptivo', 'Nota detalhes que outros perdem', 'Água'),
('Empático', 'Sente as emoções dos outros com facilidade', 'Água'),
('Intuitivo', 'Tem pressentimentos que frequentemente se confirmam', 'Água'),
('Observador', 'Excelente em detectar mentiras e enganos', 'Água'),
('Sensível', 'Conectado ao sobrenatural e ao inexplicável', 'Água'),

-- Ar (Conhecimento, Raciocínio, Comunicação)
('Erudito', 'Amplo conhecimento acadêmico', 'Ar'),
('Eloquente', 'Fala de forma convincente e persuasiva', 'Ar'),
('Estrategista', 'Planeja antes de agir, vê passos à frente', 'Ar'),
('Poliglota', 'Fala múltiplos idiomas', 'Ar'),
('Analítico', 'Resolve problemas com lógica e método', 'Ar'),

-- Terra (Resistência, Defesa, Vontade)
('Determinado', 'Não desiste facilmente, vontade inabalável', 'Terra'),
('Calmo', 'Mantém a compostura sob pressão', 'Terra'),
('Protetor', 'Defende os outros naturalmente', 'Terra'),
('Paciente', 'Sabe esperar o momento certo', 'Terra'),
('Estável', 'Difícil de desestabilizar emocionalmente', 'Terra')
ON CONFLICT (name) DO NOTHING;
```

### 3.2 Desvantagens

```sql
CREATE TABLE IF NOT EXISTS public.static_disadvantages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL
);

-- Dados do sistema Arcana RPG
INSERT INTO public.static_disadvantages (name, description) VALUES
('Impulsivo', 'Age antes de pensar, dificuldade em planejar'),
('Medroso', 'Paralisa diante de perigos inesperados'),
('Rancoroso', 'Guarda mágoas e busca vingança'),
('Desconfiado', 'Dificuldade em confiar nos outros'),
('Arrogante', 'Subestima os outros e superestima a si mesmo'),
('Ingênuo', 'Facilmente enganado, confia demais'),
('Obsessivo', 'Fixa em detalhes e perde o quadro geral'),
('Procrastinador', 'Adia decisões importantes'),
('Invejoso', 'Ressente o sucesso dos outros'),
('Pessimista', 'Espera sempre o pior resultado'),
('Segredo Sombrio', 'Carrega um peso do passado que pode ser revelado'),
('Inimigo', 'Alguém poderoso quer sua ruína'),
('Dívida', 'Deve algo a alguém que cobrará no momento errado'),
('Vício', 'Dependência que pode comprometer suas ações'),
('Condição Médica', 'Problema de saúde que limita suas capacidades')
ON CONFLICT (name) DO NOTHING;
```

### 3.3 Estados (Condições)

```sql
CREATE TABLE IF NOT EXISTS public.static_states (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  sub_category TEXT,
  description_leve TEXT,
  description_moderado TEXT,
  description_grave TEXT
);

-- Dados do sistema Arcana RPG
INSERT INTO public.static_states (name, category, sub_category, description_leve, description_moderado, description_grave) VALUES
-- Estados Físicos
('Ferido', 'Físico', 'Ferido/Lesionado', 
 'Arranhões e contusões leves, -1 em ações físicas', 
 'Ferimentos significativos, -2 em ações físicas', 
 'Ferimentos graves, precisa de tratamento urgente'),
('Exausto', 'Físico', 'Cansado/Exausto', 
 'Cansaço leve, -1 em ações prolongadas', 
 'Muito cansado, -2 em todas as ações físicas', 
 'À beira do colapso, dificuldade para se manter de pé'),
('Intoxicado', 'Físico', 'Envenenado/Intoxicado', 
 'Náusea leve, desconforto', 
 'Vômitos, tontura, -2 em todas as ações', 
 'Risco de vida, precisa de antídoto'),

-- Estados Mentais
('Amedrontado', 'Mental', 'Amedrontado', 
 'Nervosismo, -1 em ações que exigem concentração', 
 'Medo paralisante, dificuldade em agir', 
 'Pânico total, fuga ou paralisia'),
('Confuso', 'Mental', 'Confuso/Desorientado', 
 'Dificuldade de concentração, -1 em raciocínio', 
 'Desorientação, -2 em ações mentais', 
 'Incapaz de tomar decisões coerentes'),
('Estressado', 'Mental', 'Estressado', 
 'Tensão, irritabilidade leve', 
 'Ansiedade, dificuldade para relaxar', 
 'Colapso nervoso iminente'),

-- Estados Sociais
('Desacreditado', 'Social', 'Desacreditado', 
 'Questionamentos sobre sua palavra', 
 'Poucos confiam em você', 
 'Ninguém acredita em você'),
('Intimidado', 'Social', 'Intimidado', 
 'Hesitação diante de figuras de autoridade', 
 'Dificuldade em se impor', 
 'Incapaz de confrontar quem o intimidou')
ON CONFLICT (name) DO NOTHING;
```

### 3.4 Cartas de Tarô

```sql
CREATE TABLE IF NOT EXISTS public.static_tarot_cards (
  id SERIAL PRIMARY KEY,
  deck_type TEXT NOT NULL CHECK (deck_type IN ('Verbo', 'Tema', 'Adjetivo', 'Emoção')),
  word TEXT NOT NULL,
  
  UNIQUE(deck_type, word)
);

-- Baralho de Verbos
INSERT INTO public.static_tarot_cards (deck_type, word) VALUES
('Verbo', 'Buscar'), ('Verbo', 'Destruir'), ('Verbo', 'Revelar'),
('Verbo', 'Proteger'), ('Verbo', 'Enganar'), ('Verbo', 'Criar'),
('Verbo', 'Confrontar'), ('Verbo', 'Fugir'), ('Verbo', 'Negociar'),
('Verbo', 'Sacrificar'), ('Verbo', 'Observar'), ('Verbo', 'Libertar'),
('Verbo', 'Conquistar'), ('Verbo', 'Isolar'), ('Verbo', 'Unir'),
('Verbo', 'Transformar'), ('Verbo', 'Herdar'), ('Verbo', 'Esquecer'),
('Verbo', 'Recordar'), ('Verbo', 'Julgar'), ('Verbo', 'Perdoar'),
('Verbo', 'Abandonar')
ON CONFLICT (deck_type, word) DO NOTHING;

-- Baralho de Temas
INSERT INTO public.static_tarot_cards (deck_type, word) VALUES
('Tema', 'Poder'), ('Tema', 'Amor'), ('Tema', 'Morte'),
('Tema', 'Segredo'), ('Tema', 'Traição'), ('Tema', 'Família'),
('Tema', 'Riqueza'), ('Tema', 'Honra'), ('Tema', 'Vingança'),
('Tema', 'Redenção'), ('Tema', 'Loucura'), ('Tema', 'Fé'),
('Tema', 'Ambição'), ('Tema', 'Destino'), ('Tema', 'Natureza'),
('Tema', 'Tecnologia'), ('Tema', 'Guerra'), ('Tema', 'Paz'),
('Tema', 'Identidade'), ('Tema', 'Liberdade'), ('Tema', 'Justiça'),
('Tema', 'Sacrifício')
ON CONFLICT (deck_type, word) DO NOTHING;

-- Baralho de Adjetivos
INSERT INTO public.static_tarot_cards (deck_type, word) VALUES
('Adjetivo', 'Sombrio'), ('Adjetivo', 'Luminoso'), ('Adjetivo', 'Antigo'),
('Adjetivo', 'Novo'), ('Adjetivo', 'Perigoso'), ('Adjetivo', 'Sagrado'),
('Adjetivo', 'Profano'), ('Adjetivo', 'Esquecido'), ('Adjetivo', 'Proibido'),
('Adjetivo', 'Secreto'), ('Adjetivo', 'Público'), ('Adjetivo', 'Distante'),
('Adjetivo', 'Próximo'), ('Adjetivo', 'Grande'), ('Adjetivo', 'Pequeno'),
('Adjetivo', 'Precioso'), ('Adjetivo', 'Comum'), ('Adjetivo', 'Estranho'),
('Adjetivo', 'Familiar'), ('Adjetivo', 'Verdadeiro'), ('Adjetivo', 'Falso'),
('Adjetivo', 'Mortal')
ON CONFLICT (deck_type, word) DO NOTHING;

-- Baralho de Emoções
INSERT INTO public.static_tarot_cards (deck_type, word) VALUES
('Emoção', 'Medo'), ('Emoção', 'Esperança'), ('Emoção', 'Raiva'),
('Emoção', 'Tristeza'), ('Emoção', 'Alegria'), ('Emoção', 'Desespero'),
('Emoção', 'Curiosidade'), ('Emoção', 'Desconfiança'), ('Emoção', 'Culpa'),
('Emoção', 'Orgulho'), ('Emoção', 'Vergonha'), ('Emoção', 'Inveja'),
('Emoção', 'Gratidão'), ('Emoção', 'Nostalgia'), ('Emoção', 'Ansiedade'),
('Emoção', 'Serenidade'), ('Emoção', 'Solidão'), ('Emoção', 'Pertencimento'),
('Emoção', 'Confusão'), ('Emoção', 'Determinação'), ('Emoção', 'Dúvida'),
('Emoção', 'Certeza')
ON CONFLICT (deck_type, word) DO NOTHING;
```

---

## 4. Tabelas Dinâmicas Principais

### 4.1 Personagens

```sql
CREATE TABLE IF NOT EXISTS public.characters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  campaign_id BIGINT NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
  
  -- Dados Públicos
  name TEXT NOT NULL,
  image_url TEXT,
  progress_track INTEGER DEFAULT 0 CHECK (progress_track >= 0 AND progress_track <= 40),
  
  -- Dados Semi-Públicos (visíveis para o grupo, mas não essenciais)
  age INTEGER,
  physical_description TEXT,
  personality_traits TEXT[],
  
  -- Dados Secretos (apenas o dono vê)
  backstory TEXT,
  secret TEXT,
  objective TEXT,
  
  -- Pontos de Elementos (calculados, mas secretos)
  fire_points INTEGER DEFAULT 1,
  water_points INTEGER DEFAULT 1,
  air_points INTEGER DEFAULT 1,
  earth_points INTEGER DEFAULT 1,
  
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Um usuário só pode ter um personagem por campanha
  UNIQUE(user_id, campaign_id)
);

-- Habilitar RLS
ALTER TABLE public.characters ENABLE ROW LEVEL SECURITY;

-- Índices
CREATE INDEX IF NOT EXISTS idx_characters_campaign_id ON characters(campaign_id);
CREATE INDEX IF NOT EXISTS idx_characters_user_id ON characters(user_id);

-- Trigger para updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_characters_updated_at ON characters;
CREATE TRIGGER trigger_characters_updated_at
  BEFORE UPDATE ON characters
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();
```

### 4.2 Vantagens do Personagem

```sql
CREATE TABLE IF NOT EXISTS public.character_advantages (
  character_id UUID NOT NULL REFERENCES public.characters(id) ON DELETE CASCADE,
  advantage_id INTEGER NOT NULL REFERENCES public.static_advantages(id) ON DELETE CASCADE,
  
  PRIMARY KEY (character_id, advantage_id)
);

-- Habilitar RLS
ALTER TABLE public.character_advantages ENABLE ROW LEVEL SECURITY;

-- Trigger para recalcular pontos de elementos
CREATE OR REPLACE FUNCTION recalculate_element_points()
RETURNS TRIGGER AS $$
DECLARE
  char_id UUID;
  fire_count INTEGER;
  water_count INTEGER;
  air_count INTEGER;
  earth_count INTEGER;
BEGIN
  -- Determinar o character_id afetado
  IF TG_OP = 'DELETE' THEN
    char_id := OLD.character_id;
  ELSE
    char_id := NEW.character_id;
  END IF;
  
  -- Contar vantagens por elemento
  SELECT 
    COALESCE(SUM(CASE WHEN sa.element = 'Fogo' THEN 1 ELSE 0 END), 0),
    COALESCE(SUM(CASE WHEN sa.element = 'Água' THEN 1 ELSE 0 END), 0),
    COALESCE(SUM(CASE WHEN sa.element = 'Ar' THEN 1 ELSE 0 END), 0),
    COALESCE(SUM(CASE WHEN sa.element = 'Terra' THEN 1 ELSE 0 END), 0)
  INTO fire_count, water_count, air_count, earth_count
  FROM character_advantages ca
  JOIN static_advantages sa ON ca.advantage_id = sa.id
  WHERE ca.character_id = char_id;
  
  -- Atualizar personagem (base de 1 + contagem)
  UPDATE characters SET
    fire_points = 1 + fire_count,
    water_points = 1 + water_count,
    air_points = 1 + air_count,
    earth_points = 1 + earth_count
  WHERE id = char_id;
  
  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  ELSE
    RETURN NEW;
  END IF;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_recalculate_elements ON character_advantages;
CREATE TRIGGER trigger_recalculate_elements
  AFTER INSERT OR DELETE ON character_advantages
  FOR EACH ROW
  EXECUTE FUNCTION recalculate_element_points();
```

### 4.3 Desvantagens do Personagem

```sql
CREATE TABLE IF NOT EXISTS public.character_disadvantages (
  character_id UUID NOT NULL REFERENCES public.characters(id) ON DELETE CASCADE,
  disadvantage_id INTEGER NOT NULL REFERENCES public.static_disadvantages(id) ON DELETE CASCADE,
  
  PRIMARY KEY (character_id, disadvantage_id)
);

-- Habilitar RLS
ALTER TABLE public.character_disadvantages ENABLE ROW LEVEL SECURITY;
```

### 4.4 Estados Ativos

```sql
CREATE TABLE IF NOT EXISTS public.active_states (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  character_id UUID NOT NULL REFERENCES public.characters(id) ON DELETE CASCADE,
  state_id INTEGER NOT NULL REFERENCES public.static_states(id) ON DELETE CASCADE,
  intensity TEXT NOT NULL CHECK (intensity IN ('Leve', 'Moderado', 'Grave')),
  applied_at_turn INTEGER,
  applied_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Evitar estados duplicados no mesmo personagem
  UNIQUE(character_id, state_id)
);

-- Habilitar RLS
ALTER TABLE public.active_states ENABLE ROW LEVEL SECURITY;

-- Índice
CREATE INDEX IF NOT EXISTS idx_active_states_character_id ON active_states(character_id);
```

### 4.5 Cartas de Tarô da Cena Atual

```sql
CREATE TABLE IF NOT EXISTS public.current_scene_tarot (
  campaign_id BIGINT PRIMARY KEY REFERENCES public.campaigns(id) ON DELETE CASCADE,
  verb_card_id INTEGER REFERENCES public.static_tarot_cards(id),
  theme_card_id INTEGER REFERENCES public.static_tarot_cards(id),
  adjective_card_id INTEGER REFERENCES public.static_tarot_cards(id),
  emotion_card_id INTEGER REFERENCES public.static_tarot_cards(id),
  drawn_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Habilitar RLS
ALTER TABLE public.current_scene_tarot ENABLE ROW LEVEL SECURITY;
```

---

## 5. Tabelas de Criação de Mundo

### 5.1 Declarações

```sql
CREATE TABLE IF NOT EXISTS public.campaign_declarations (
  id SERIAL PRIMARY KEY,
  campaign_id BIGINT NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
  author_user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  declaration_text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Habilitar RLS
ALTER TABLE public.campaign_declarations ENABLE ROW LEVEL SECURITY;

-- Índice
CREATE INDEX IF NOT EXISTS idx_campaign_declarations_campaign_id ON campaign_declarations(campaign_id);
```

### 5.2 Pool de Segredos (antes da distribuição)

```sql
CREATE TABLE IF NOT EXISTS public.campaign_secrets (
  id SERIAL PRIMARY KEY,
  campaign_id BIGINT NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
  author_user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  secret_text TEXT NOT NULL,
  assigned_to_user_id UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Habilitar RLS
ALTER TABLE public.campaign_secrets ENABLE ROW LEVEL SECURITY;

-- Índice
CREATE INDEX IF NOT EXISTS idx_campaign_secrets_campaign_id ON campaign_secrets(campaign_id);
```

---

## 6. Views para Dados Públicos

```sql
-- View que expõe apenas dados públicos dos personagens
CREATE OR REPLACE VIEW public.public_characters AS
SELECT 
  c.id,
  c.user_id,
  c.campaign_id,
  c.name,
  c.image_url,
  c.progress_track,
  c.age,
  c.physical_description,
  c.personality_traits,
  p.username as player_name,
  p.avatar_url as player_avatar
FROM characters c
JOIN profiles p ON c.user_id = p.id;
```

---

## 7. Funções Auxiliares para RLS

```sql
-- Verifica se o usuário é membro de uma campanha
CREATE OR REPLACE FUNCTION public.is_campaign_member(p_campaign_id BIGINT)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM campaign_players
    WHERE campaign_id = p_campaign_id AND user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Verifica se o usuário é o host da campanha
CREATE OR REPLACE FUNCTION public.is_campaign_host(p_campaign_id BIGINT)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM campaigns
    WHERE id = p_campaign_id AND host_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Verifica se o usuário é dono do personagem
CREATE OR REPLACE FUNCTION public.is_character_owner(p_character_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM characters
    WHERE id = p_character_id AND user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Obtém o campaign_id de um personagem (útil para políticas)
CREATE OR REPLACE FUNCTION public.get_character_campaign(p_character_id UUID)
RETURNS BIGINT AS $$
  SELECT campaign_id FROM characters WHERE id = p_character_id;
$$ LANGUAGE sql SECURITY DEFINER;
```

---

## 8. Políticas de Row Level Security (RLS)

### 8.1 Profiles

```sql
-- Qualquer usuário autenticado pode ler perfis (dados públicos)
CREATE POLICY "Perfis são públicos para leitura"
ON public.profiles FOR SELECT
TO authenticated
USING (true);

-- Usuários só podem atualizar seu próprio perfil
CREATE POLICY "Usuários podem atualizar seu próprio perfil"
ON public.profiles FOR UPDATE
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());
```

### 8.2 Campaigns

```sql
-- Membros podem ler suas campanhas
CREATE POLICY "Membros podem ler campanhas"
ON public.campaigns FOR SELECT
TO authenticated
USING (is_campaign_member(id) OR host_id = auth.uid());

-- Usuários autenticados podem criar campanhas
CREATE POLICY "Usuários podem criar campanhas"
ON public.campaigns FOR INSERT
TO authenticated
WITH CHECK (host_id = auth.uid());

-- Apenas o host pode atualizar a campanha
CREATE POLICY "Host pode atualizar campanha"
ON public.campaigns FOR UPDATE
TO authenticated
USING (host_id = auth.uid())
WITH CHECK (host_id = auth.uid());

-- Apenas o host pode deletar a campanha
CREATE POLICY "Host pode deletar campanha"
ON public.campaigns FOR DELETE
TO authenticated
USING (host_id = auth.uid());
```

### 8.3 Campaign Players

```sql
-- Membros podem ver outros membros da campanha
CREATE POLICY "Membros podem ver jogadores da campanha"
ON public.campaign_players FOR SELECT
TO authenticated
USING (is_campaign_member(campaign_id));

-- Usuários podem se adicionar a campanhas (via invite_code no app)
CREATE POLICY "Usuários podem entrar em campanhas"
ON public.campaign_players FOR INSERT
TO authenticated
WITH CHECK (user_id = auth.uid());

-- Jogadores podem sair, hosts podem remover outros
CREATE POLICY "Jogadores podem sair ou host pode remover"
ON public.campaign_players FOR DELETE
TO authenticated
USING (user_id = auth.uid() OR is_campaign_host(campaign_id));
```

### 8.4 Characters

```sql
-- Donos podem ver todos os dados de seus personagens
CREATE POLICY "Donos podem ver seus personagens"
ON public.characters FOR SELECT
TO authenticated
USING (user_id = auth.uid());

-- Usuários podem criar personagens para si mesmos em campanhas que participam
CREATE POLICY "Usuários podem criar seus personagens"
ON public.characters FOR INSERT
TO authenticated
WITH CHECK (
  user_id = auth.uid() 
  AND is_campaign_member(campaign_id)
);

-- Donos podem atualizar seus personagens
CREATE POLICY "Donos podem atualizar seus personagens"
ON public.characters FOR UPDATE
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Donos podem deletar seus personagens
CREATE POLICY "Donos podem deletar seus personagens"
ON public.characters FOR DELETE
TO authenticated
USING (user_id = auth.uid());
```

### 8.5 Character Advantages/Disadvantages

```sql
-- Apenas donos podem ver suas vantagens
CREATE POLICY "Donos podem ver suas vantagens"
ON public.character_advantages FOR SELECT
TO authenticated
USING (is_character_owner(character_id));

-- Donos podem gerenciar suas vantagens
CREATE POLICY "Donos podem inserir vantagens"
ON public.character_advantages FOR INSERT
TO authenticated
WITH CHECK (is_character_owner(character_id));

CREATE POLICY "Donos podem remover vantagens"
ON public.character_advantages FOR DELETE
TO authenticated
USING (is_character_owner(character_id));

-- Mesmas políticas para desvantagens
CREATE POLICY "Donos podem ver suas desvantagens"
ON public.character_disadvantages FOR SELECT
TO authenticated
USING (is_character_owner(character_id));

CREATE POLICY "Donos podem inserir desvantagens"
ON public.character_disadvantages FOR INSERT
TO authenticated
WITH CHECK (is_character_owner(character_id));

CREATE POLICY "Donos podem remover desvantagens"
ON public.character_disadvantages FOR DELETE
TO authenticated
USING (is_character_owner(character_id));
```

### 8.6 Active States

```sql
-- Membros da campanha podem ver estados ativos (públicos)
CREATE POLICY "Membros podem ver estados ativos"
ON public.active_states FOR SELECT
TO authenticated
USING (
  is_campaign_member(get_character_campaign(character_id))
);

-- Donos podem gerenciar estados de seus personagens
CREATE POLICY "Donos podem adicionar estados"
ON public.active_states FOR INSERT
TO authenticated
WITH CHECK (is_character_owner(character_id));

CREATE POLICY "Donos podem atualizar estados"
ON public.active_states FOR UPDATE
TO authenticated
USING (is_character_owner(character_id))
WITH CHECK (is_character_owner(character_id));

CREATE POLICY "Donos podem remover estados"
ON public.active_states FOR DELETE
TO authenticated
USING (is_character_owner(character_id));
```

### 8.7 Current Scene Tarot

```sql
-- Membros podem ver as cartas da cena
CREATE POLICY "Membros podem ver cartas de tarô"
ON public.current_scene_tarot FOR SELECT
TO authenticated
USING (is_campaign_member(campaign_id));

-- Narrador pode gerenciar cartas (via check no app)
CREATE POLICY "Membros podem inserir cartas"
ON public.current_scene_tarot FOR INSERT
TO authenticated
WITH CHECK (is_campaign_member(campaign_id));

CREATE POLICY "Membros podem atualizar cartas"
ON public.current_scene_tarot FOR UPDATE
TO authenticated
USING (is_campaign_member(campaign_id))
WITH CHECK (is_campaign_member(campaign_id));
```

### 8.8 Campaign Declarations

```sql
-- Membros podem ver declarações
CREATE POLICY "Membros podem ver declarações"
ON public.campaign_declarations FOR SELECT
TO authenticated
USING (is_campaign_member(campaign_id));

-- Membros podem inserir declarações
CREATE POLICY "Membros podem inserir declarações"
ON public.campaign_declarations FOR INSERT
TO authenticated
WITH CHECK (
  author_user_id = auth.uid() 
  AND is_campaign_member(campaign_id)
);
```

### 8.9 Campaign Secrets

```sql
-- Segredos são write-only antes da distribuição
-- Após distribuição, apenas o destinatário pode ler o seu
CREATE POLICY "Autores podem inserir segredos"
ON public.campaign_secrets FOR INSERT
TO authenticated
WITH CHECK (
  author_user_id = auth.uid() 
  AND is_campaign_member(campaign_id)
);

-- Apenas o destinatário pode ver seu segredo atribuído
CREATE POLICY "Destinatários podem ver seu segredo"
ON public.campaign_secrets FOR SELECT
TO authenticated
USING (assigned_to_user_id = auth.uid());
```

---

## 9. Storage Buckets

Execute no painel do Supabase Storage:

```sql
-- Bucket para avatares de usuário
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

-- Bucket para imagens de personagem
INSERT INTO storage.buckets (id, name, public)
VALUES ('character-images', 'character-images', true)
ON CONFLICT (id) DO NOTHING;

-- Políticas para avatars
CREATE POLICY "Avatares são públicos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'avatars');

CREATE POLICY "Usuários podem fazer upload de seus avatares"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'avatars' 
  AND (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Usuários podem atualizar seus avatares"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'avatars' 
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Políticas para imagens de personagem
CREATE POLICY "Imagens de personagem são públicas"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'character-images');

CREATE POLICY "Usuários podem fazer upload de imagens"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'character-images');
```

---

## 10. RPCs (Remote Procedure Calls)

### 10.1 Distribuir Segredos

```sql
-- RPC para distribuir segredos aleatoriamente (ninguém recebe o próprio)
CREATE OR REPLACE FUNCTION public.distribute_secrets(p_campaign_id BIGINT)
RETURNS VOID AS $$
DECLARE
  secrets_cursor CURSOR FOR 
    SELECT id, author_user_id FROM campaign_secrets 
    WHERE campaign_id = p_campaign_id AND assigned_to_user_id IS NULL
    ORDER BY random();
  players_cursor CURSOR FOR 
    SELECT user_id FROM campaign_players 
    WHERE campaign_id = p_campaign_id
    ORDER BY random();
  secret_record RECORD;
  player_record RECORD;
  assignments JSONB := '[]'::jsonb;
BEGIN
  -- Verificar se é o host
  IF NOT is_campaign_host(p_campaign_id) THEN
    RAISE EXCEPTION 'Apenas o host pode distribuir segredos';
  END IF;
  
  -- Implementação simplificada: atribuir sequencialmente com shuffle
  -- (implementação completa requer algoritmo de matching mais sofisticado)
  FOR secret_record IN secrets_cursor LOOP
    FOR player_record IN players_cursor LOOP
      IF player_record.user_id != secret_record.author_user_id THEN
        UPDATE campaign_secrets 
        SET assigned_to_user_id = player_record.user_id 
        WHERE id = secret_record.id;
        EXIT;
      END IF;
    END LOOP;
  END LOOP;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### 10.2 Sortear Cartas de Tarô

```sql
-- RPC para sortear as 4 cartas de tarô da cena
CREATE OR REPLACE FUNCTION public.draw_tarot_cards(p_campaign_id BIGINT)
RETURNS TABLE(verb TEXT, theme TEXT, adjective TEXT, emotion TEXT) AS $$
DECLARE
  v_verb_id INTEGER;
  v_theme_id INTEGER;
  v_adjective_id INTEGER;
  v_emotion_id INTEGER;
BEGIN
  -- Sortear uma carta de cada baralho
  SELECT id INTO v_verb_id FROM static_tarot_cards 
    WHERE deck_type = 'Verbo' ORDER BY random() LIMIT 1;
  SELECT id INTO v_theme_id FROM static_tarot_cards 
    WHERE deck_type = 'Tema' ORDER BY random() LIMIT 1;
  SELECT id INTO v_adjective_id FROM static_tarot_cards 
    WHERE deck_type = 'Adjetivo' ORDER BY random() LIMIT 1;
  SELECT id INTO v_emotion_id FROM static_tarot_cards 
    WHERE deck_type = 'Emoção' ORDER BY random() LIMIT 1;
  
  -- Inserir ou atualizar na tabela
  INSERT INTO current_scene_tarot (campaign_id, verb_card_id, theme_card_id, adjective_card_id, emotion_card_id, drawn_at)
  VALUES (p_campaign_id, v_verb_id, v_theme_id, v_adjective_id, v_emotion_id, NOW())
  ON CONFLICT (campaign_id) DO UPDATE SET
    verb_card_id = v_verb_id,
    theme_card_id = v_theme_id,
    adjective_card_id = v_adjective_id,
    emotion_card_id = v_emotion_id,
    drawn_at = NOW();
  
  -- Retornar as palavras
  RETURN QUERY
  SELECT 
    (SELECT word FROM static_tarot_cards WHERE id = v_verb_id),
    (SELECT word FROM static_tarot_cards WHERE id = v_theme_id),
    (SELECT word FROM static_tarot_cards WHERE id = v_adjective_id),
    (SELECT word FROM static_tarot_cards WHERE id = v_emotion_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

---

## Instruções de Execução

1. **Acesse o SQL Editor** no painel do Supabase
2. **Execute os scripts na ordem** apresentada neste documento
3. **Verifique cada execução** antes de prosseguir para a próxima seção
4. **Teste as políticas RLS** usando o SQL abaixo:

```sql
-- Teste: Simular usuário autenticado
SET request.jwt.claims = '{"sub": "seu-user-id-aqui"}';

-- Tentar ler personagens de outros (deve retornar vazio)
SELECT * FROM characters WHERE user_id != auth.uid();

-- Tentar ler seu próprio personagem (deve funcionar)
SELECT * FROM characters WHERE user_id = auth.uid();
```

> [!CAUTION]
> Execute os scripts em um ambiente de desenvolvimento primeiro. Erros de sintaxe ou lógica podem comprometer a integridade do banco de dados.