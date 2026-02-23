import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

async function setup() {
    console.log("Checking buckets...");
    const { data, error } = await supabase.storage.listBuckets();
    if (error) {
        console.error("Error listing buckets:", error.message);
        return;
    }

    const bucketName = "uploads";
    if (!data.find(b => b.name === bucketName)) {
        console.log(`Creating bucket '${bucketName}'...`);
        const { error: createError } = await supabase.storage.createBucket(bucketName, {
            public: true,
            allowedMimeTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'],
            fileSizeLimit: 5242880 // 5MB
        });
        if (createError) console.error("Error creating bucket:", createError.message);
        else console.log("Bucket created successfully.");
    } else {
        console.log(`Bucket '${bucketName}' already exists.`);
    }
}

setup();
