"use client";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function SmoothScrolling({ children }: { children: React.ReactNode }) {
    // Optional: Synchronize Lenis with GSAP ScrollTrigger
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // This is the core magic to make GSAP ScrollTrigger 
        // and Lenis play nice together.
        ScrollTrigger.refresh();
    }, []);

    return (
        <ReactLenis
            root
            options={{
                lerp: 0.1,
                duration: 1.2,
                smoothWheel: true,
                wheelMultiplier: 1,
                touchMultiplier: 2,
                infinite: false,
            }}
        >
            {children}
        </ReactLenis>
    );
}

export default SmoothScrolling;
