"use client";

import Image from "next/image";

const brands = [
    "/brand/brand1.png",
    "/brand/brand2.png",
    "/brand/brand3.png",
    "/brand/brand4.png",
    "/brand/brand5.png",
    "/brand/brand6.png"
];

export function TrustedBrands() {
    return (
        <section className="py-20 bg-white overflow-hidden relative border-y border-neutral-100">
            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 35s linear infinite;
                }
                .marquee-container:hover .animate-marquee {
                    animation-play-state: paused;
                }
            `}</style>

            {/* <div className="container mx-auto px-4 mb-12 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4">
                    Trusted by Industry Leaders
                </h3>
                <p className="text-neutral-500 max-w-2xl mx-auto text-lg">
                    We are proud to partner with innovative companies and government institutions to deliver digital excellence.
                </p>
            </div> */}

            <div className="marquee-container relative w-full flex overflow-hidden py-4 group">
                {/* Gradient fades for edge smoothing */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

                {/* Marquee Container */}
                <div className="flex whitespace-nowrap animate-marquee">
                    {/* Duplicate arrays to ensure seamless looping without visual gap */}
                    {[...brands, ...brands, ...brands, ...brands].map((brand, idx) => (
                        <div
                            key={idx}
                            className="flex items-center justify-center px-4 md:px-8 mx-4 w-[160px] md:w-[200px] h-[80px] md:h-[100px] hover:scale-90 transition-transform duration-500 ease-out cursor-pointer"
                        >
                            <div className="relative w-full h-full">
                                <Image
                                    src={brand}
                                    alt={`Trusted Partner ${idx}`}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
