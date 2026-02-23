-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    year INTEGER,
    client TEXT,
    location TEXT,
    url TEXT,
    technologies TEXT[], -- Array of technologies used
    workflow TEXT, -- Estimated work flow description
    image_url TEXT, -- Portfolio image URL
    description TEXT -- Detail text area
);

-- 2. Our Services Table
CREATE TABLE IF NOT EXISTS services (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    technologies TEXT[], -- Technologies related to the service
    image_url TEXT -- Service image
);

-- 3. Blog Table
CREATE TABLE IF NOT EXISTS blogs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL, -- For URL usage
    thumbnail_url TEXT,
    image_album_urls TEXT[], -- Array of image URLs
    category TEXT,
    content TEXT, -- Main blog content
    author TEXT
);

-- 4. Contact Us Table
CREATE TABLE IF NOT EXISTS contacts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    needs TEXT, -- Client need description
    category TEXT,
    location TEXT,
    message TEXT
);

-- Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Creating policies (Public Read for content, Public Insert for Contact)
-- Adjust these based on auth requirements. Assuming public read access for portfolio data.

CREATE POLICY "Public items are viewable by everyone" ON projects FOR SELECT USING (true);
CREATE POLICY "Public items are viewable by everyone" ON services FOR SELECT USING (true);
CREATE POLICY "Public items are viewable by everyone" ON blogs FOR SELECT USING (true);

-- Contact form needs insert permission for anon users
CREATE POLICY "Anyone can submit contact form" ON contacts FOR INSERT WITH CHECK (true);
