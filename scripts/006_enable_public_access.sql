-- Habilitar acesso público para todas as tabelas
-- Remover RLS ou criar políticas que permitam acesso público total

-- Política para permitir leitura pública de reclamações
DROP POLICY IF EXISTS "Allow public read access to reclamacoes" ON reclamacoes;
CREATE POLICY "Allow public read access to reclamacoes" ON reclamacoes FOR SELECT USING (true);

-- Política para permitir inserção pública de reclamações
DROP POLICY IF EXISTS "Allow public insert to reclamacoes" ON reclamacoes;
CREATE POLICY "Allow public insert to reclamacoes" ON reclamacoes FOR INSERT WITH CHECK (true);

-- Política para permitir atualização pública de upvotes em reclamações
DROP POLICY IF EXISTS "Allow public update upvotes on reclamacoes" ON reclamacoes;
CREATE POLICY "Allow public update upvotes on reclamacoes" ON reclamacoes FOR UPDATE USING (true);

-- Política para permitir leitura pública de comentários
DROP POLICY IF EXISTS "Allow public read access to comentarios" ON comentarios;
CREATE POLICY "Allow public read access to comentarios" ON comentarios FOR SELECT USING (true);

-- Política para permitir inserção pública de comentários
DROP POLICY IF EXISTS "Allow public insert to comentarios" ON comentarios;
CREATE POLICY "Allow public insert to comentarios" ON comentarios FOR INSERT WITH CHECK (true);

-- Política para permitir leitura pública de upvotes
DROP POLICY IF EXISTS "Allow public read access to upvotes" ON upvotes;
CREATE POLICY "Allow public read access to upvotes" ON upvotes FOR SELECT USING (true);

-- Política para permitir inserção pública de upvotes
DROP POLICY IF EXISTS "Allow public insert to upvotes" ON upvotes;
CREATE POLICY "Allow public insert to upvotes" ON upvotes FOR INSERT WITH CHECK (true);

-- Política para permitir remoção pública de upvotes
DROP POLICY IF EXISTS "Allow public delete from upvotes" ON upvotes;
CREATE POLICY "Allow public delete from upvotes" ON upvotes FOR DELETE USING (true);
