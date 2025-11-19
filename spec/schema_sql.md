-- Arquivo: spec/schema_sql.md
-- Descrição: Script SQL inicial para configurar as tabelas do projeto Arcana Hub no Supabase.

-- Tabela 1: profiles
-- Armazena dados públicos dos usuários, estendendo a tabela auth.users.
-- A relação é um-para-um com auth.users.
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  updated_at TIMESTAMPTZ,
  username TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,

  CONSTRAINT username_length CHECK (char_length(username) \u003e= 3)
);

-- Tabela 2: campaigns
-- Armazena as informações principais de cada campanha de RPG.
CREATE TABLE public.campaigns (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  host_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE
);

-- Políticas de Segurança Iniciais (Row Level Security)
-- Por padrão, ninguém pode acessar as tabelas. O acesso será liberado
-- explicitamente em marcos futuros.

-- Habilitar RLS para a tabela de perfis
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Habilitar RLS para a tabela de campanhas
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;