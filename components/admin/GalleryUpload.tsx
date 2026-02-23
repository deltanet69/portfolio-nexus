"use client";
import React, { useState, useRef } from "react";
import { Upload, X, Image as ImageIcon, Loader2, Plus } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Props {
    value: string[];
    onChange: (urls: string[]) => void;
    label?: string;
    bucket?: string;
    folder?: string;
}

export default function GalleryUpload({ value = [], onChange, label, bucket = "uploads", folder = "projects/gallery" }: Props) {
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);
        try {
            const newUrls: string[] = [...value];

            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const fileExt = file.name.split('.').pop();
                const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
                const filePath = folder ? `${folder}/${fileName}` : fileName;

                const { error: uploadError } = await supabase.storage
                    .from(bucket)
                    .upload(filePath, file);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from(bucket)
                    .getPublicUrl(filePath);

                newUrls.push(publicUrl);
            }

            onChange(newUrls);
        } catch (error: any) {
            console.error("Gallery upload error:", error);
            alert("Error uploading images: " + (error.message || "Unknown error"));
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    }

    function removeImage(index: number) {
        const next = value.filter((_, i) => i !== index);
        onChange(next);
    }

    return (
        <div className="space-y-4">
            {label && <label className="block text-sm font-semibold text-neutral-700">{label}</label>}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {value.map((url, index) => (
                    <div key={url + index} className="relative group aspect-square rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50 shadow-sm transition-all hover:shadow-md">
                        <img src={url} alt={`Gallery ${index}`} className="h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="p-2 bg-white rounded-full text-red-600 hover:bg-red-50 transition-colors shadow-lg"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex flex-col items-center justify-center aspect-square rounded-xl border-2 border-dashed border-neutral-200 bg-neutral-50 hover:bg-neutral-100 hover:border-[#FD0001]/30 transition-all group"
                >
                    {uploading ? (
                        <Loader2 className="w-6 h-6 text-[#FD0001] animate-spin" />
                    ) : (
                        <>
                            <div className="p-2 bg-white rounded-full shadow-sm mb-2 group-hover:scale-110 transition-transform">
                                <Plus className="w-5 h-5 text-neutral-400 group-hover:text-[#FD0001]" />
                            </div>
                            <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Add Image</p>
                        </>
                    )}
                </button>
            </div>

            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                multiple
                className="hidden"
            />
        </div>
    );
}
