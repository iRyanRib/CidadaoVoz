-- Removendo políticas RLS que exigiam autenticação
-- Permitir acesso público total às reclamações
DROP POLICY IF EXISTS "Reclamações são visíveis para todos" ON reclamacoes;
DROP POLICY IF EXISTS "Usuários autenticados podem criar reclamações" ON reclamacoes;
DROP POLICY IF EXISTS "Usuários podem dar upvote apenas uma vez por reclamação" ON upvotes;
DROP POLICY IF EXISTS "Upvotes são visíveis para todos" ON upvotes;
DROP POLICY IF EXISTS "Usuários autenticados podem comentar" ON comentarios;
DROP POLICY IF EXISTS "Comentários são visíveis para todos" ON comentarios;

-- Criar novas políticas para acesso público total
CREATE POLICY "Acesso público total às reclamações" ON reclamacoes FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Acesso público total aos upvotes" ON upvotes FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Acesso público total aos comentários" ON comentarios FOR ALL USING (true) WITH CHECK (true);
