import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

async function debug() {
    console.log("Checking projects table columns...");
    // Try to select everything from projects
    const { data, error } = await supabase.from('projects').select('*').limit(1);

    if (error) {
        console.log("Error selecting *:", error.message);
        console.log("Details:", error.details);
        console.log("Hint:", error.hint);
    } else {
        console.log("Successfully queried 1 row.");
        if (data.length > 0) {
            console.log("Columns:", Object.keys(data[0]));
        } else {
            console.log("Table is empty. Still don't know columns.");
            // Try to insert a dummy row with just 'title' to see what happens
            const { error: insertError } = await supabase.from('projects').insert({ title: 'Test' });
            if (insertError) {
                console.log("Insert Error (check if 'title' exists):", insertError.message);
            }
        }
    }
}

debug();
