-- Criar tabela de reclamações conforme especificado
CREATE TABLE IF NOT EXISTS public.reclamacoes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome_usuario TEXT,
  reclamacao TEXT NOT NULL,
  categoria TEXT NOT NULL,
  resumo TEXT NOT NULL,
  upvotes INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  file_url TEXT,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Habilitar Row Level Security
ALTER TABLE public.reclamacoes ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para permitir que todos vejam as reclamações (público)
CREATE POLICY "Permitir visualização pública de reclamações" 
  ON public.reclamacoes FOR SELECT 
  USING (true);

-- Permitir que usuários autenticados criem reclamações
CREATE POLICY "Permitir criação de reclamações por usuários autenticados" 
  ON public.reclamacoes FOR INSERT 
  WITH CHECK (auth.uid() IS NOT NULL);

-- Permitir que usuários editem suas próprias reclamações
CREATE POLICY "Permitir edição de reclamações próprias" 
  ON public.reclamacoes FOR UPDATE 
  USING (auth.uid() = user_id);

-- Permitir que usuários deletem suas próprias reclamações
CREATE POLICY "Permitir exclusão de reclamações próprias" 
  ON public.reclamacoes FOR DELETE 
  USING (auth.uid() = user_id);
