-- Migration Script: Static Portfolio Projects -> Supabase
-- This script populates the 'projects' table with initial dummy data matched to the NextKit aesthetic.

DELETE FROM projects; -- Optional: Clear existing if you want a fresh start

INSERT INTO projects (title, slug, year, client, location, url, tech_stack, description, content, cover_image, gallery, category, featured)
VALUES 
(
  'Deloitte', 
  'deloitte-dashboard', 
  2024, 
  'Deloitte Indonesia', 
  'Jakarta, Indonesia', 
  'https://deloitte.com', 
  ARRAY['Figma', 'Design System', 'Dashboard', 'Data Visualisation'], 
  'Project was about precision and information.',
  '<h2>Overview</h2><p>A comprehensive executive dashboard redesign for Deloitte''s internal analytics platform.</p><h2>Challenge</h2><p>Deloitte''s legacy dashboard suffered from information overload — dozens of KPIs rendered in dense tables that required significant cognitive load to interpret.</p><h2>Solution</h2><p>We rebuilt the information architecture from the ground up, grouping metrics by business function and introducing progressive disclosure patterns.</p>',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2340&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2340&auto=format&fit=crop'
  ],
  'UI/UX', 
  true
),
(
  'New Age', 
  'new-age-app', 
  2024, 
  'New Age Foods', 
  'Surabaya, Indonesia', 
  'https://example.com/new-age', 
  ARRAY['React Native', 'Expo', 'Supabase', 'Stripe'], 
  'Snacks for the soul',
  '<h2>Overview</h2><p>A cross-platform mobile app for New Age Foods, a healthy snack brand.</p><h2>Challenge</h2><p>The brand had a passionate following online but no mobile presence. Their WhatsApp-based ordering process was unscalable.</p><h2>Solution</h2><p>We built a React Native app with Expo for rapid cross-platform delivery. Supabase powered the real-time order tracking.</p>',
  'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=2340&auto=format&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=2340&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2340&auto=format&fit=crop'
  ],
  'Apps Development', 
  true
),
(
  'Sebastian', 
  'sebastian-portfolio', 
  2023, 
  'Sebastian Hartono', 
  'Bandung, Indonesia', 
  'https://example.com/sebastian', 
  ARRAY['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS'], 
  'Just a classic portfolio',
  '<h2>Overview</h2><p>A personal portfolio website for Sebastian Hartono, a senior product designer.</p><h2>Challenge</h2><p>Previous attempts using no-code tools resulted in bloated pages with poor Lighthouse scores.</p><h2>Solution</h2><p>We chose Next.js for static generation and optimal Core Web Vitals. Framer Motion handled subtle entrance animations.</p>',
  'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2455&auto=format&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2455&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2564&auto=format&fit=crop'
  ],
  'Web Development', 
  true
),
(
  'Mochnix', 
  'mochnix-dashboard', 
  2023, 
  'Mochnix Analytics', 
  'Bali, Indonesia', 
  'https://example.com/mochnix', 
  ARRAY['Figma', 'Prototyping', 'Data Visualisation', 'Accessibility'], 
  'Admin dashboard for data analysis',
  '<h2>Overview</h2><p>A B2B SaaS analytics dashboard for Mochnix, a data intelligence startup.</p><h2>Challenge</h2><p>Mochnix''s MVP had been built by engineers without design involvement.</p><h2>Solution</h2><p>We ran three rounds of usability testing before touching pixels. Findings drove a complete restructure of the navigation.</p>',
  'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2340&auto=format&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2340&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2344&auto=format&fit=crop'
  ],
  'UI/UX', 
  false
),
(
  'Artistic', 
  'artistic-agency', 
  2023, 
  'Artistic Creative Agency', 
  'Jakarta, Indonesia', 
  'https://example.com/artistic', 
  ARRAY['Next.js', 'GSAP', 'Three.js', 'Headless CMS'], 
  'Creative agency landing page',
  '<h2>Overview</h2><p>A high-impact landing page for Artistic, a boutique creative agency.</p><h2>Challenge</h2><p>Artistic needed to differentiate in a saturated market where every creative agency claims to be ''bold''.</p><h2>Solution</h2><p>We used Three.js for a subtle 3D hero element and GSAP ScrollTrigger for scroll-driven reveals.</p>',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2340&auto=format&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2340&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2340&auto=format&fit=crop'
  ],
  'Web Development', 
  false
),
(
  'FitLife', 
  'fitlife-app', 
  2024, 
  'FitLife Wellness', 
  'Yogyakarta, Indonesia', 
  'https://example.com/fitlife', 
  ARRAY['React Native', 'Expo', 'HealthKit', 'Google Fit', 'Supabase'], 
  'Health and fitness tracking app',
  '<h2>Overview</h2><p>A health and fitness tracking app for FitLife Wellness.</p><h2>Challenge</h2><p>The fitness app space is saturated. FitLife needed a differentiated experience.</p><h2>Solution</h2><p>We built a React Native app with deep HealthKit and Google Fit integration.</p>',
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2340&auto=format&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2340&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2340&auto=format&fit=crop'
  ],
  'Apps Development', 
  false
);
