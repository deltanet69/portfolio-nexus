-- Add missing project fields for detailed Case Studies
ALTER TABLE projects ADD COLUMN IF NOT EXISTS challenge TEXT;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS solution TEXT;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS deliverables TEXT[] DEFAULT '{}';

-- The 'content' (Full Content) and 'gallery' (Project Gallery) columns already exist, 
-- but this ensures they are formatted correctly and have defaults.
ALTER TABLE projects ALTER COLUMN content SET DEFAULT '';
ALTER TABLE projects ALTER COLUMN gallery SET DEFAULT '{}';

-- Ensure read access is still public
DROP POLICY IF EXISTS "Enable read access for all users" ON projects;
CREATE POLICY "Enable read access for all users" ON projects FOR SELECT USING (true);
