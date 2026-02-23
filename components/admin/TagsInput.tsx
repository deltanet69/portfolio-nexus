"use client";
import { useState, KeyboardEvent } from "react";
import { X } from "lucide-react";

interface Props {
    value: string[];
    onChange: (tags: string[]) => void;
    placeholder?: string;
}

export default function TagsInput({ value, onChange, placeholder = "Add tag…" }: Props) {
    const [input, setInput] = useState("");

    function addTag(tag: string) {
        const t = tag.trim();
        if (t && !value.includes(t)) onChange([...value, t]);
        setInput("");
    }

    function handleKey(e: KeyboardEvent<HTMLInputElement>) {
        if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(input); }
        if (e.key === "Backspace" && !input && value.length) onChange(value.slice(0, -1));
    }

    return (
        <div className="flex flex-wrap gap-2 px-3 py-2.5 border border-neutral-200 rounded-xl bg-white min-h-[46px] focus-within:ring-2 focus-within:ring-[#FD0001]/20 focus-within:border-[#FD0001]/50 transition-all">
            {value.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FD0001]/10 text-[#FD0001] text-xs font-semibold">
                    {tag}
                    <button type="button" onClick={() => onChange(value.filter((t) => t !== tag))} className="hover:text-red-800">
                        <X className="w-3 h-3" />
                    </button>
                </span>
            ))}
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                onBlur={() => input && addTag(input)}
                placeholder={value.length === 0 ? placeholder : ""}
                className="flex-1 min-w-[120px] text-sm outline-none text-neutral-800 placeholder-neutral-400 bg-transparent"
            />
        </div>
    );
}
