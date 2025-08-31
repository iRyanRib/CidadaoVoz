# 🗄️ Setup do Banco de Dados Supabase

## Passo 1: Acessar o SQL Editor do Supabase

1. Vá para https://supabase.com/dashboard
2. Selecione seu projeto (mhpijixnromkjuyxaeyv)
3. No menu lateral, clique em **"SQL Editor"**

## Passo 2: Executar os Scripts SQL (na ordem)

### Script 1: Criar Tabela de Reclamações
```sql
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
  user_id UUID
);

-- Habilitar Row Level Security
ALTER TABLE public.reclamacoes ENABLE ROW LEVEL SECURITY;
```

### Script 2: Criar Tabela de Comentários
```sql
-- Criar tabela de comentários
CREATE TABLE IF NOT EXISTS public.comentarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reclamacao_id UUID NOT NULL REFERENCES public.reclamacoes(id) ON DELETE CASCADE,
  user_id UUID,
  nome_usuario TEXT,
  comentario TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security
ALTER TABLE public.comentarios ENABLE ROW LEVEL SECURITY;
```

### Script 3: Criar Políticas de Acesso Público
```sql
-- Políticas para reclamações (acesso público total)
DROP POLICY IF EXISTS "Allow public read access to reclamacoes" ON reclamacoes;
CREATE POLICY "Allow public read access to reclamacoes" ON reclamacoes FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert to reclamacoes" ON reclamacoes;
CREATE POLICY "Allow public insert to reclamacoes" ON reclamacoes FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update upvotes on reclamacoes" ON reclamacoes;
CREATE POLICY "Allow public update upvotes on reclamacoes" ON reclamacoes FOR UPDATE USING (true);

-- Políticas para comentários (acesso público total)
DROP POLICY IF EXISTS "Allow public read access to comentarios" ON comentarios;
CREATE POLICY "Allow public read access to comentarios" ON comentarios FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert to comentarios" ON comentarios;
CREATE POLICY "Allow public insert to comentarios" ON comentarios FOR INSERT WITH CHECK (true);
```

### Script 4: Inserir Dados de Exemplo
```sql
-- Inserir dados de exemplo para testar
INSERT INTO public.reclamacoes (nome_usuario, reclamacao, categoria, resumo, upvotes) VALUES
('João Silva', 'A rua da minha casa está com vários buracos há meses. Já choveu várias vezes e a situação só piora. Os carros não conseguem passar direito e é perigoso para pedestres.', 'Infraestrutura Viária', 'Buracos na Rua das Flores precisam de reparo urgente', 45),
('Maria Santos', 'O posto de saúde do bairro está sempre lotado e não tem médicos suficientes. As pessoas ficam horas esperando e muitas vezes voltam para casa sem atendimento.', 'Saúde Pública', 'Falta de médicos no Posto de Saúde Central', 78),
('Carlos Oliveira', 'As lâmpadas da praça estão queimadas há semanas. À noite fica muito escuro e perigoso, principalmente para quem precisa passar por ali.', 'Iluminação Pública', 'Iluminação da Praça Central não funciona', 32),
('Ana Costa', 'O parque infantil está abandonado. Os brinquedos estão quebrados e enferrujados, representando risco para as crianças. Precisamos de manutenção urgente.', 'Áreas de Lazer', 'Parque infantil do bairro precisa de manutenção', 56),
(NULL, 'O lixo não está sendo coletado regularmente na nossa rua. Já faz uma semana que os sacos estão acumulando na calçada, causando mau cheiro e atraindo animais.', 'Limpeza Urbana', 'Coleta de lixo irregular na Rua São João', 23);
```

## Passo 3: Verificar se funcionou

Execute este comando para verificar:
```sql
SELECT * FROM public.reclamacoes LIMIT 5;
```

## Passo 4: Encontrar sua API Key

1. No painel do Supabase, vá em **Settings** → **API**
2. Copie a **"anon/public"** key (uma chave longa que começa com `eyJ...`)
3. Substitua no arquivo `.env.local` do projeto

## ✅ Após executar todos os scripts

Volte ao terminal e execute:
```bash
npm run dev
```

A aplicação deve funcionar corretamente!
