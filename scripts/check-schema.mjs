import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

async function check() {
    const { data, error } = await supabase.from('projects').select('*').limit(1);
    if (error) {
        console.error("Error querying projects:", error.message);
    } else {
        console.log("Columns in projects:", Object.keys(data[0] || {}));
    }

    const { data: blog, error: blogError } = await supabase.from('blog_posts').select('*').limit(1);
    if (blogError) {
        console.error("Error querying blog_posts:", blogError.message);
    } else {
        console.log("Columns in blog_posts:", Object.keys(blog[0] || {}));
    }
}

check();
