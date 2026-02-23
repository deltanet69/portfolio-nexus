// ─── Supabase Database Types ──────────────────────────────────────────────────

export type UserRole = "superadmin" | "editor";
export type PublishStatus = "draft" | "published" | "scheduled";

export interface Project {
    id: string;
    title: string;
    slug: string;
    year: number | null;
    client: string | null;
    location: string | null;
    url: string | null;
    tech_stack: string[];
    description: string | null;
    content: string | null;
    cover_image: string | null;
    gallery: string[];
    category: string | null;
    challenge: string | null;
    solution: string | null;
    deliverables: string[];
    featured: boolean;
    testimonial: string | null;
    created_at: string;
    updated_at: string;
}

export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string | null;
    cover_image: string | null;
    thumbnail: string | null;
    category: string | null;
    tags: string[];
    author: string | null;
    author_avatar: string | null;
    author_role: string | null;
    gallery: string[];
    quote_text: string | null;
    quote_author: string | null;
    read_time: number | null;
    published_at: string | null;
    is_published: boolean;
    meta_title: string | null;
    meta_description: string | null;
    created_at: string;
    updated_at: string;
}

export interface ContactMessage {
    id: string;
    first_name: string | null;
    last_name: string | null;
    email: string | null;
    phone: string | null;
    service: string | null;
    budget: string | null;
    message: string | null;
    created_at: string;
    read: boolean;
}

export interface AdminUser {
    id: string;
    full_name: string | null;
    email: string | null;
    phone: string | null;
    role: UserRole;
    last_login_at: string | null;
    created_at: string;
}
