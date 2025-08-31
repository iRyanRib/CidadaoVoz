-- Criar tabela de comentários
CREATE TABLE IF NOT EXISTS public.comentarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reclamacao_id UUID NOT NULL REFERENCES public.reclamacoes(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  nome_usuario TEXT,
  comentario TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security
ALTER TABLE public.comentarios ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para comentários
CREATE POLICY "Permitir visualização pública de comentários" 
  ON public.comentarios FOR SELECT 
  USING (true);

CREATE POLICY "Permitir criação de comentários por usuários autenticados" 
  ON public.comentarios FOR INSERT 
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Permitir edição de comentários próprios" 
  ON public.comentarios FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Permitir exclusão de comentários próprios" 
  ON public.comentarios FOR DELETE 
  USING (auth.uid() = user_id);
