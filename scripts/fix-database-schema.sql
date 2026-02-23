-- Database Fix: Align Schema and RLS for Admin Panel
-- Run this in Supabase SQL Editor to fix missing columns and access issues.

-- 1. Add missing columns to 'projects'
ALTER TABLE projects ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now());
ALTER TABLE projects ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT false;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS tech_stack TEXT[] DEFAULT '{}';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS gallery TEXT[] DEFAULT '{}';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS testimonial TEXT;

-- 1b. Ensure 'admin_users' table exists
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  full_name text,
  email text UNIQUE,
  phone text,
  role text DEFAULT 'editor',
  last_login_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 2. Add missing columns to 'blog_posts'
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now());
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS is_published BOOLEAN DEFAULT false;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS published_at TIMESTAMP WITH TIME ZONE;

-- 3. Add missing columns to 'contact_messages'
ALTER TABLE contact_messages ADD COLUMN IF NOT EXISTS read BOOLEAN DEFAULT false;

-- 4. Create trigger function for automatic updated_at
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 5. Attach triggers (will fail if already exists, using DO block to be safe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'tr_projects_updated_at') THEN
        CREATE TRIGGER tr_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION handle_updated_at();
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'tr_blog_posts_updated_at') THEN
        CREATE TRIGGER tr_blog_posts_updated_at BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE FUNCTION handle_updated_at();
    END IF;
END $$;

-- 6. ENSURE RLS PERSMISSIONS
-- This ensures that both the public and authenticated admins can see the data.
-- Replace ANY existing restrictive policies.

DROP POLICY IF EXISTS "Public items are viewable by everyone" ON projects;
DROP POLICY IF EXISTS "Enable read access for all users" ON projects;
CREATE POLICY "Enable read access for all users" ON projects FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable all access for authenticated users" ON projects;
CREATE POLICY "Enable all access for authenticated users" ON projects 
FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Enable read access for all users" ON blog_posts;
CREATE POLICY "Enable read access for all users" ON blog_posts FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable all access for authenticated users" ON blog_posts;
CREATE POLICY "Enable all access for authenticated users" ON blog_posts 
FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Enable insert for all users" ON contact_messages;
CREATE POLICY "Enable insert for all users" ON contact_messages FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Enable all access for authenticated users" ON contact_messages;
CREATE POLICY "Enable all access for authenticated users" ON contact_messages 
FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 7. ADMIN USERS RLS
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Break recursion with a SECURITY DEFINER function
-- This runs with the privileges of the creator (bypass RLS)
CREATE OR REPLACE FUNCTION check_is_superadmin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM admin_users 
    WHERE id = auth.uid() AND role = 'superadmin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP POLICY IF EXISTS "Enable read access for all authenticated users" ON admin_users;
CREATE POLICY "Enable read access for all authenticated users" ON admin_users
FOR SELECT TO authenticated USING (true);

-- Allow users to insert their own profile (crucial for auto-sync)
DROP POLICY IF EXISTS "Users can insert own profile" ON admin_users;
CREATE POLICY "Users can insert own profile" ON admin_users
FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

-- Allow users to update their own profile (name, phone)
DROP POLICY IF EXISTS "Users can update own profile" ON admin_users;
CREATE POLICY "Users can update own profile" ON admin_users
FOR UPDATE TO authenticated USING (auth.uid() = id);

-- Superadmins can do everything else (Insert others, Delete, Update others)
DROP POLICY IF EXISTS "Enable all access for superadmins" ON admin_users;
CREATE POLICY "Enable all access for superadmins" ON admin_users
FOR ALL TO authenticated USING (check_is_superadmin());
