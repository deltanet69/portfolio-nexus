"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, Grid3X3 } from "lucide-react";

interface ProjectGalleryProps {
    images: string[];
    title: string;
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const isOpen = lightboxIndex !== null;

    const openLightbox = (i: number) => setLightboxIndex(i);
    const closeLightbox = () => setLightboxIndex(null);

    const prev = useCallback(() => {
        if (lightboxIndex === null) return;
        setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
    }, [lightboxIndex, images.length]);

    const next = useCallback(() => {
        if (lightboxIndex === null) return;
        setLightboxIndex((lightboxIndex + 1) % images.length);
    }, [lightboxIndex, images.length]);

    // Keyboard navigation
    useEffect(() => {
        if (!isOpen) return;
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [isOpen, prev, next]);

    // Lock body scroll when lightbox is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    if (!images || images.length === 0) return null;

    return (
        <>
            {/* ── Section ──────────────────────────────────────────────────────── */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <span className="w-5 h-0.5 bg-[#FD0001]" />
                        <span className="text-md font-bold text-[#FD0001] uppercase tracking-widest">
                            Project Gallery
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-neutral-400 font-medium">
                        <Grid3X3 className="w-3.5 h-3.5" />
                        {images.length} screenshots
                    </div>
                </div>

                <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-8 leading-tight">
                    Mockup Showcase
                </h2>

                {/* Grid: 1 big left + 2 small stacked right + remaining row */}
                <div className="space-y-4">
                    {/* First row: featured (big) + 2 stacked */}
                    <div className="grid grid-cols-3 gap-4">
                        {/* Featured image */}
                        <div
                            className="col-span-2 relative aspect-[16/10] rounded-2xl overflow-hidden group cursor-pointer"
                            onClick={() => openLightbox(0)}
                        >
                            <Image
                                src={images[0]}
                                alt={`${title} — screenshot 1`}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-lg">
                                    <ZoomIn className="w-5 h-5 text-[#FD0001]" />
                                </div>
                            </div>
                        </div>

                        {/* Two stacked */}
                        <div className="grid grid-rows-2 gap-4">
                            {images.slice(1, 3).map((src, i) => (
                                <div
                                    key={i}
                                    className="relative rounded-2xl overflow-hidden group cursor-pointer"
                                    onClick={() => openLightbox(i + 1)}
                                >
                                    <Image
                                        src={src}
                                        alt={`${title} — screenshot ${i + 2}`}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-lg">
                                            <ZoomIn className="w-4 h-4 text-[#FD0001]" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Remaining images in equal-width row */}
                    {images.length > 3 && (
                        <div
                            className="grid gap-4"
                            style={{ gridTemplateColumns: `repeat(${images.length - 3}, 1fr)` }}
                        >
                            {images.slice(3).map((src, i) => (
                                <div
                                    key={i}
                                    className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer"
                                    onClick={() => openLightbox(i + 3)}
                                >
                                    <Image
                                        src={src}
                                        alt={`${title} — screenshot ${i + 4}`}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-lg">
                                            <ZoomIn className="w-4 h-4 text-[#FD0001]" />
                                        </div>
                                    </div>
                                    {/* "View more" badge on last image if more exist */}
                                    {i === images.slice(3).length - 1 && images.length > 5 && (
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                            <span className="text-white text-lg font-bold">+{images.length - 4} more</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* ── Lightbox ─────────────────────────────────────────────────────── */}
            {isOpen && lightboxIndex !== null && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm"
                    onClick={closeLightbox}
                >
                    {/* Close button */}
                    <button
                        className="absolute top-5 right-5 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
                        onClick={closeLightbox}
                        aria-label="Close"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {/* Counter */}
                    <div className="absolute top-5 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-semibold">
                        {lightboxIndex + 1} / {images.length}
                    </div>

                    {/* Image container */}
                    <div
                        className="relative max-w-5xl w-full mx-10 aspect-[16/9]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            key={lightboxIndex}
                            src={images[lightboxIndex]}
                            alt={`${title} — screenshot ${lightboxIndex + 1}`}
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>

                    {/* Prev button */}
                    {images.length > 1 && (
                        <button
                            className="absolute left-4 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#FD0001] text-white transition-all duration-300 hover:scale-110"
                            onClick={(e) => { e.stopPropagation(); prev(); }}
                            aria-label="Previous"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                    )}

                    {/* Next button */}
                    {images.length > 1 && (
                        <button
                            className="absolute right-4 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#FD0001] text-white transition-all duration-300 hover:scale-110"
                            onClick={(e) => { e.stopPropagation(); next(); }}
                            aria-label="Next"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    )}

                    {/* Thumbnail strip */}
                    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
                        {images.map((src, i) => (
                            <button
                                key={i}
                                onClick={(e) => { e.stopPropagation(); setLightboxIndex(i); }}
                                className={`relative w-14 h-10 rounded-lg overflow-hidden border-2 transition-all duration-300 ${i === lightboxIndex
                                    ? "border-[#FD0001] scale-110 shadow-lg shadow-red-500/30"
                                    : "border-white/20 opacity-60 hover:opacity-100 hover:border-white/50"
                                    }`}
                            >
                                <Image
                                    src={src}
                                    alt={`Thumb ${i + 1}`}
                                    fill
                                    className="object-cover"
                                />
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}
