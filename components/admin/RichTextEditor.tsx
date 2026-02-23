"use client";
import { useRef, useEffect } from "react";
import {
    Bold, Italic, Underline, List, ListOrdered,
    Heading2, Heading3, Link, Image, Quote, Code2, Minus,
} from "lucide-react";

interface Props {
    value: string;
    onChange: (html: string) => void;
    placeholder?: string;
    minHeight?: string;
}

export default function RichTextEditor({
    value, onChange,
    placeholder = "Start writing…",
    minHeight = "280px",
}: Props) {
    const editorRef = useRef<HTMLDivElement>(null);
    const lastHtml = useRef(value);

    // Initialise content only once
    useEffect(() => {
        if (editorRef.current && !editorRef.current.innerHTML) {
            editorRef.current.innerHTML = value;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function exec(cmd: string, val?: string) {
        document.execCommand(cmd, false, val);
        editorRef.current?.focus();
        handleInput();
    }

    function handleInput() {
        const html = editorRef.current?.innerHTML ?? "";
        if (html !== lastHtml.current) {
            lastHtml.current = html;
            onChange(html);
        }
    }

    function insertLink() {
        const url = prompt("Enter URL");
        if (url) exec("createLink", url);
    }

    function insertImage() {
        const url = prompt("Enter image URL");
        if (url) exec("insertImage", url);
    }

    const toolbarBtns = [
        { icon: Bold, title: "Bold", action: () => exec("bold") },
        { icon: Italic, title: "Italic", action: () => exec("italic") },
        { icon: Underline, title: "Underline", action: () => exec("underline") },
        { icon: Heading2, title: "Heading 2", action: () => exec("formatBlock", "<h2>") },
        { icon: Heading3, title: "Heading 3", action: () => exec("formatBlock", "<h3>") },
        { icon: Quote, title: "Blockquote", action: () => exec("formatBlock", "<blockquote>") },
        { icon: Code2, title: "Code", action: () => exec("formatBlock", "<pre>") },
        { icon: List, title: "Bullet List", action: () => exec("insertUnorderedList") },
        { icon: ListOrdered, title: "Ordered List", action: () => exec("insertOrderedList") },
        { icon: Minus, title: "Divider", action: () => exec("insertHorizontalRule") },
        { icon: Link, title: "Link", action: insertLink },
        { icon: Image, title: "Image", action: insertImage },
    ];

    return (
        <div className="border border-neutral-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#FD0001]/20 focus-within:border-[#FD0001]/50 transition-all">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-0.5 px-2 py-2 bg-neutral-50 border-b border-neutral-200">
                {toolbarBtns.map(({ icon: Icon, title, action }) => (
                    <button
                        key={title}
                        type="button"
                        title={title}
                        onMouseDown={(e) => { e.preventDefault(); action(); }}
                        className="p-2 rounded-lg text-neutral-500 hover:bg-white hover:text-neutral-900 hover:shadow-sm transition-all duration-150"
                    >
                        <Icon className="w-3.5 h-3.5" />
                    </button>
                ))}
            </div>

            {/* Editable area */}
            <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={handleInput}
                onBlur={handleInput}
                data-placeholder={placeholder}
                style={{ minHeight }}
                className={`
                    px-5 py-4 text-sm text-neutral-800 outline-none bg-white
                    [&:empty:before]:content-[attr(data-placeholder)] [&:empty:before]:text-neutral-400
                    prose prose-sm max-w-none
                    [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-4 [&_h2]:mb-2
                    [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-3 [&_h3]:mb-1.5
                    [&_blockquote]:border-l-4 [&_blockquote]:border-[#FD0001] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-neutral-600
                    [&_pre]:bg-neutral-100 [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:font-mono [&_pre]:text-xs
                    [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5
                    [&_a]:text-[#FD0001] [&_a]:underline
                    [&_img]:max-w-full [&_img]:rounded-lg [&_img]:mt-2
                    [&_hr]:border-neutral-200 [&_hr]:my-4
                `}
            />
        </div>
    );
}
