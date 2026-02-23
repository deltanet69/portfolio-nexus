import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

async function probe() {
    const columnsToTest = [
        'id', 'title', 'slug', 'year', 'client', 'location',
        'url', 'tech_stack', 'tags', 'description', 'content',
        'cover_image', 'image', 'gallery', 'category', 'featured'
    ];

    console.log("Probing columns in 'projects' table...");

    for (const col of columnsToTest) {
        const { error } = await supabase.from('projects').select(col).limit(1);
        if (error) {
            console.log(`❌ [projects] ${col}: ${error.code} - ${error.message}`);
        } else {
            console.log(`✅ [projects] ${col} exists.`);
        }
    }

    console.log("\nProbing columns in 'blog_posts' table...");
    const blogCols = ['id', 'slug', 'title', 'excerpt', 'content', 'cover_image', 'thumbnail', 'category', 'tags', 'date', 'published_at'];
    for (const col of blogCols) {
        const { error } = await supabase.from('blog_posts').select(col).limit(1);
        if (error) {
            console.log(`❌ [blog_posts] ${col}: ${error.code} - ${error.message}`);
        } else {
            console.log(`✅ [blog_posts] ${col} exists.`);
        }
    }
}

probe();
