import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

async function testInsert() {
    console.log("Testing string vs array for 'category'...");

    // Test string
    const { error: sError } = await supabase.from('projects').insert({
        slug: 'test-string-' + Date.now(),
        title: 'Test',
        category: 'UI/UX'
    });
    if (sError) console.log("String Result:", sError.message);
    else console.log("String Result: SUCCESS");

    // Test array
    const { error: aError } = await supabase.from('projects').insert({
        slug: 'test-array-' + Date.now(),
        title: 'Test',
        category: ['UI/UX']
    });
    if (aError) console.log("Array Result:", aError.message);
    else console.log("Array Result: SUCCESS");
}

testInsert();
