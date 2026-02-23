"use client";

import { motion } from "framer-motion";

interface RunningTextProps {
    items: string[];
}

export default function RunningText({ items }: RunningTextProps) {
    // Duplicate items to ensure smooth infinite scroll
    const marqueeItems = [...items, ...items, ...items, ...items];

    return (
        <div className="w-full overflow-hidden bg-transparent py-10 relative z-10 flex ">
            <motion.div
                className="flex whitespace-nowrap items-center"
                animate={{
                    x: [0, -1035], // Approximate width to shift, adjust based on content
                }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 10,
                }}
            >
                {marqueeItems.map((text, idx) => {
                    // Alternate style: 50% white or transparent with 1px white stroke
                    const isOutline = idx % 2 === 1;

                    return (
                        <div key={idx} className="flex items-center">
                            <span
                                className={`text-[60px] md:text-[80px] font-bold tracking-tight uppercase px-4 ${isOutline
                                    ? "text-transparent stroke-text"
                                    : "text-white/50"
                                    }`}
                                style={isOutline ? { WebkitTextStroke: "0.5px rgba(255,255,255,0.8)" } : {}}
                            >
                                {text}
                            </span>

                            {/* Dot Separator */}
                            <div className="mx-6 md:mx-10 flex-shrink-0">
                                <img
                                    src="/new/dot.png"
                                    alt="dot"
                                    className="w-10 h-10 md:w-22 md:h-22 pr-10 object-contain"
                                    onError={(e) => {
                                        // Fallback to CSS circle if image is missing
                                        e.currentTarget.style.display = 'none';
                                        e.currentTarget.parentElement!.innerHTML = '<div class="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#C2FF41]"></div>';
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </motion.div>
        </div>
    );
}
