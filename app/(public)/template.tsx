"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Preloader from "@/components/Preloader";

export default function Template({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isHome = pathname === "/";

    return (
        <>
            {/* If we are on the homepage, fire the big preloader */}
            {isHome && <Preloader />}

            {/* Subtle premium entry animation for every page route change */}
            <motion.div
                initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                    duration: 0.6,
                    ease: "easeOut",
                    // slight delay so if the preloader is running, this waits behind it a bit naturally
                    delay: isHome ? 0.3 : 0
                }}
            >
                {children}
            </motion.div>
        </>
    );
}
