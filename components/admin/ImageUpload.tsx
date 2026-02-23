"use client";
import React, { useState, useRef } from "react";
import { Upload, X, Image as ImageIcon, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Props {
    value: string;
    onChange: (url: string) => void;
    label?: string;
    bucket?: string;
    folder?: string;
}

export default function ImageUpload({ value, onChange, label, bucket = "uploads", folder = "blog" }: Props) {
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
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

            onChange(publicUrl);
        } catch (error: any) {
            console.error("Upload error:", error);
            alert("Error uploading image: " + (error.message || "Unknown error"));
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    }

    return (
        <div className="space-y-2">
            {label && <label className="block text-sm font-semibold text-neutral-700">{label}</label>}

            <div className="relative group">
                {value ? (
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
                        <img src={value} alt="Preview" className="h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="p-2 bg-white rounded-full text-neutral-800 hover:bg-neutral-100 transition-colors"
                            >
                                <Upload className="w-4 h-4" />
                            </button>
                            <button
                                type="button"
                                onClick={() => onChange("")}
                                className="p-2 bg-white rounded-full text-red-600 hover:bg-red-50 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="flex flex-col items-center justify-center w-full aspect-video rounded-xl border-2 border-dashed border-neutral-200 bg-neutral-50 hover:bg-neutral-100 hover:border-[#FD0001]/30 transition-all group"
                    >
                        {uploading ? (
                            <Loader2 className="w-8 h-8 text-[#FD0001] animate-spin" />
                        ) : (
                            <>
                                <div className="p-3 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                                    <ImageIcon className="w-6 h-6 text-neutral-400 group-hover:text-[#FD0001]" />
                                </div>
                                <p className="text-sm font-medium text-neutral-600">Click to upload image</p>
                                <p className="text-xs text-neutral-400 mt-1">PNG, JPG or WEBP (Max 5MB)</p>
                            </>
                        )}
                    </button>
                )}

                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                />
            </div>
        </div>
    );
}
