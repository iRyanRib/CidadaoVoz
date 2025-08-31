-- Criar tabela para controlar upvotes individuais
CREATE TABLE IF NOT EXISTS public.upvotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reclamacao_id UUID NOT NULL REFERENCES public.reclamacoes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(reclamacao_id, user_id)
);

-- Habilitar Row Level Security
ALTER TABLE public.upvotes ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para upvotes
CREATE POLICY "Permitir visualização pública de upvotes" 
  ON public.upvotes FOR SELECT 
  USING (true);

CREATE POLICY "Permitir criação de upvotes por usuários autenticados" 
  ON public.upvotes FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Permitir remoção de upvotes próprios" 
  ON public.upvotes FOR DELETE 
  USING (auth.uid() = user_id);
