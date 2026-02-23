"use client";
import React, { useRef, useState } from "react";
import { Card, CarouselContext } from "@/components/ui/apple-cards-carousel";
import { Code, Layout, Smartphone, Globe, Cloud, Database } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function ServicesCarousel() {
    const sectionRef = useRef<HTMLElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    useGSAP(() => {
        const section = sectionRef.current;
        const scrollContainer = scrollRef.current;

        if (section && scrollContainer) {
            // How much total we need to move the cards to the left
            const getAmountToScroll = () => {
                let amount = scrollContainer.scrollWidth - window.innerWidth + 100; // adding 100px explicit padding at the end
                return amount > 0 ? amount : 0;
            };

            // Calculate a dynamic height for the container so the scrolling speed feels natural (1:1 ratio)
            const getSectionHeight = () => {
                return getAmountToScroll() + window.innerHeight;
            };

            // Apply dynamic height directly via GSAP setter so it updates if window resizes
            gsap.set(section, { height: () => getSectionHeight() });

            const tween = gsap.to(scrollContainer, {
                x: () => -getAmountToScroll(),
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: "bottom bottom", // ScrollTrigger ends exactly when the bottom of the section hits the bottom of the viewport
                    scrub: true, // Smooth 1:1 scrubbing without lag
                    invalidateOnRefresh: true, // Recalculate everything on resize
                }
            });

            return () => {
                tween.kill();
            };
        }
    }, { scope: sectionRef });

    const handleCardClose = (index: number) => {
        setCurrentIndex(index);
    };

    return (
        <CarouselContext.Provider value={{ onCardClose: handleCardClose, currentIndex }}>
            {/* The outer container defining the total scroll height, solving flex-parent pin-spacer bugs */}
            <section ref={sectionRef} className="w-full relative bg-[#fcfcfc] border-y border-neutral-100">

                {/* The Sticky Container that stays in the viewport */}
                <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">

                    {/* Header */}
                    <div className="w-full px-4 lg:px-8 z-[20] text-center mb-8 md:mb-12 flex-shrink-0">
                        <h2 className="container mx-auto text-4xl md:text-6xl font-extrabold text-neutral-800 tracking-tight font-sans">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r to-[#C01718] from-[#FD0001]">Nexus</span> Services
                        </h2>
                        <p className="mt-4 text-neutral-500 font-medium text-base md:text-lg max-w-2xl mx-auto">
                            Slide to explore our comprehensive range of digital capabilities crafted to elevate your business.
                        </p>
                    </div>

                    {/* The horizontal scrolling container */}
                    <div
                        ref={scrollRef}
                        className="flex items-center gap-6 md:gap-10 pl-4 md:pl-16 lg:pl-[10vw] pr-8 md:pr-16 lg:pr-[20vw] pb-8 w-max flex-shrink-0"
                    >
                        {data.map((card, index) => (
                            <div key={card.src} className="flex-shrink-0 group hover:-translate-y-4 transition-transform duration-500 ease-out">
                                <Card card={card} index={index} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </CarouselContext.Provider>
    );
}

const DummyContent = () => {
    return (
        <>
            {[...new Array(3).fill(1)].map((_, index) => {
                return (
                    <div
                        key={"dummy-content" + index}
                        className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
                    >
                        <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
                            <span className="font-bold text-neutral-700 dark:text-neutral-200">
                                Detailed service description goes here.
                            </span>{" "}
                            We provide top-notch solutions tailored to your needs, ensuring high quality and performance.
                        </p>
                        <img
                            src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=3556&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="Macbook mockup from Aceternity UI"
                            height="500"
                            width="500"
                            className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
                        />
                    </div>
                );
            })}
        </>
    );
};

const data = [
    {
        category: "Web Development",
        title: "Building modern, responsive websites.",
        src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=3544&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: <DummyContent />,
        icon: <Code className="w-6 h-6 text-white" />
    },
    {
        category: "UI/UX Design",
        title: "Crafting intuitive user experiences.",
        src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=3500&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: <DummyContent />,
        icon: <Layout className="w-6 h-6 text-white" />
    },
    {
        category: "Mobile Apps",
        title: "Developing native and cross-platform apps.",
        src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: <DummyContent />,
        icon: <Smartphone className="w-6 h-6 text-white" />
    },
    {
        category: "SEO Optimization",
        title: "Improving your online visibility.",
        src: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: <DummyContent />,
        icon: <Globe className="w-6 h-6 text-white" />
    },
    {
        category: "Cloud Services",
        title: "Scalable cloud infrastructure solutions.",
        src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3544&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: <DummyContent />,
        icon: <Cloud className="w-6 h-6 text-white" />
    },
    {
        category: "Database Design",
        title: "Efficient and secure data management.",
        src: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=3526&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: <DummyContent />,
        icon: <Database className="w-6 h-6 text-white" />
    },

];
