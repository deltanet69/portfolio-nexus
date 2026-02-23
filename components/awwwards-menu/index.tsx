"use client";

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Button from './Button';
import Nav from './Nav';

export default function AwwwardsMenu({ isScrolled }: { isScrolled?: boolean }) {
    const [isActive, setIsActive] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const checkBreakpoints = () => {
            setIsMobile(window.innerWidth < 1024);
        };
        checkBreakpoints();
        window.addEventListener('resize', checkBreakpoints);
        return () => window.removeEventListener('resize', checkBreakpoints);
    }, []);

    // Exact synchronization with Button.tsx CSS positioning constraints
    const toggleWidth = 56; // Matching Button.tsx size of 56px
    const toggleHeight = 56; // Matching Button.tsx size of 56px
    // Calculate top based on isScrolled
    // Unscrolled: py-6 (24) + logo center (48/2) = 48. button center (56/2) = 28. 48-28 = 20.
    // Scrolled: py-4 (16) + logo center (48/2) = 40. button center (56/2) = 28. 40-28 = 12.
    const toggleTop = isScrolled ? 12 : 20;
    const toggleRight = 24; // right-6 is 24px 

    const menu = {
        open: {
            width: isMobile ? "calc(100vw - 32px)" : "550px",
            height: isMobile ? "calc(100vh - 32px)" : "calc(100vh - 48px)",
            top: isMobile ? "16px" : "24px",
            right: isMobile ? "16px" : "24px",
            transition: { duration: 0.75, type: "tween" as const, ease: [0.76, 0, 0.24, 1] as const }
        },
        closed: {
            width: `${toggleWidth}px`,
            height: `${toggleHeight}px`,
            top: `${toggleTop}px`,
            right: `${toggleRight}px`,
            transition: { duration: 0.75, delay: 0.35, type: "tween" as const, ease: [0.76, 0, 0.24, 1] as const }
        }
    }

    if (!mounted) return null; // Wait until layout is calculated

    return (
        <>
            {/* The animated panel */}
            <div className="fixed top-0 right-0 z-[90]">
                <motion.div
                    className="absolute bg-[#1A1A1A] rounded-[2rem] shadow-2xl overflow-hidden"
                    variants={menu}
                    animate={isActive ? "open" : "closed"}
                    initial="closed"
                >
                    <AnimatePresence>
                        {isActive && <Nav setIsActive={setIsActive} />}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* The toggle button */}
            <Button
                isActive={isActive}
                toggleMenu={() => { setIsActive(!isActive) }}
                top={toggleTop}
                right={toggleRight}
            />

            {/* Optional backdrop overlay */}
            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80]"
                        onClick={() => setIsActive(false)}
                    />
                )}
            </AnimatePresence>
        </>
    )
}
