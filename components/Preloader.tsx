"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Fake progress loading
        let currentProgress = 0;
        const targetDuration = 2500; // 2.5 seconds for a premium feel
        const intervalTime = 30; // ms
        const steps = targetDuration / intervalTime;
        const increment = 100 / steps;

        const timer = setInterval(() => {
            currentProgress += increment;

            // Add some randomness to make it look like real loading
            if (Math.random() > 0.8) {
                currentProgress += Math.random() * 5;
            }

            if (currentProgress >= 100) {
                currentProgress = 100;
                setProgress(100);
                clearInterval(timer);

                // Wait a moment after reaching 100% before exiting
                setTimeout(() => {
                    setIsLoading(false);
                }, 400); // reduced slightly to align with cool exit
            } else {
                setProgress(Math.floor(currentProgress));
            }
        }, intervalTime);

        return () => clearInterval(timer);
    }, []);

    // Variants for the text and progress elements fading out First
    const contentVariants = {
        initial: { opacity: 0, scale: 0.95 },
        animate: {
            opacity: 1,
            scale: 1,
            transition: { duration: 1, ease: 'easeOut' as const }
        },
        exit: {
            opacity: 0,
            y: -50,
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] as any }
        }
    };

    const columns = 5;

    return (
        <AnimatePresence>
            {isLoading && (
                <>
                    {/* The Background Layer - Staggered Columns representing a premium exit */}
                    <div className="fixed inset-0 z-[9998] flex w-full h-full pointer-events-none">
                        {[...Array(columns)].map((_, i) => (
                            <motion.div
                                key={`col-${i}`}
                                className="h-full flex-1 bg-[#070707]"
                                initial={{ top: 0 }}
                                exit={{ top: "-100vh" }}
                                transition={{
                                    duration: 0.8,
                                    ease: [0.76, 0, 0.24, 1],
                                    delay: 0.4 + (i * 0.08) // Staggered exits
                                }}
                                style={{ position: "relative" }}
                            />
                        ))}
                    </div>

                    {/* The Content Layer */}
                    <motion.div
                        key="preloader-content"
                        variants={contentVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center text-white pointer-events-none"
                    >
                        <div className="w-full max-w-sm px-8 flex flex-col items-center gap-10">
                            {/* Brand Logo / Text */}
                            <div className="flex items-center gap-3">
                                <span className="text-4xl md:text-5xl font-black tracking-[0.3em] uppercase">
                                    NEXUS
                                </span>
                                <span className="w-3 h-3 rounded-full bg-[#C2FF41] shadow-[0_0_20px_rgba(194,255,65,0.8)] animate-pulse" />
                            </div>

                            {/* Progress Bar Container */}
                            <div className="w-full flex flex-col gap-3">
                                {/* Progress Number & Label */}
                                <div className="flex justify-between items-end text-xs md:text-sm font-medium text-white/50 uppercase tracking-[0.2em]">
                                    <span>Experience Loading</span>
                                    <span className="text-white font-bold">{progress}%</span>
                                </div>

                                {/* The Bar */}
                                <div className="w-full h-[1px] bg-white/10 overflow-hidden relative">
                                    <motion.div
                                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-[#C2FF41] to-[#C2FF41] shadow-[0_0_15px_rgba(194,255,65,1)]"
                                        initial={{ width: "0%" }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.1, ease: "linear" }}
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
