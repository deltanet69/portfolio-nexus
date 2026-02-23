import { motion } from 'framer-motion';
import { perspective, slideIn } from "./anim";
import Link from 'next/link';
import { Instagram, Linkedin, Twitter, Facebook } from 'lucide-react';

export const links = [
    { title: "Home", href: "/" },
    { title: "About Us", href: "/about" },
    { title: "Our Services", href: "/services" },
    { title: "Portfolio", href: "/projects" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
];

export const footerLinks = [
    { title: "Facebook", href: "#", icon: Facebook },
    { title: "LinkedIn", href: "#", icon: Linkedin },
    { title: "Instagram", href: "#", icon: Instagram },
    { title: "Twitter", href: "#", icon: Twitter }
];

export default function Nav({ setIsActive }: { setIsActive: (val: boolean) => void }) {
    return (
        <div className="flex flex-col justify-between items-start h-full px-8 md:px-12 py-16 box-border">
            {/* Links Section */}
            <div className="flex flex-col gap-4 mt-8">
                {
                    links.map((link, i) => {
                        const { title, href } = link;
                        return (
                            <div key={`b_${i}`} className="perspective-[160px] [perspective-origin:bottom]">
                                <motion.div
                                    custom={i}
                                    variants={perspective}
                                    initial="initial"
                                    animate="enter"
                                    exit="exit"
                                >
                                    <Link
                                        href={href}
                                        className="text-white text-4xl md:text-5xl font-normal hover:text-[#FD0001] transition-colors duration-300"
                                        onClick={() => setIsActive(false)}
                                    >
                                        {title}
                                    </Link>
                                </motion.div>
                            </div>
                        )
                    })
                }
            </div>

            {/* Footer Section */}
            <motion.div className="flex flex-wrap gap-6 w-full mt-10">
                {
                    footerLinks.map((link, i) => {
                        const { title, href, icon: Icon } = link;
                        return (
                            <motion.a
                                variants={slideIn}
                                custom={i}
                                initial="initial"
                                animate="enter"
                                exit="exit"
                                key={`f_${i}`}
                                href={href}
                                className="text-white/60 hover:text-white transition-colors duration-300 flex items-center gap-2"
                            >
                                <Icon className='w-5 h-5' />
                                <span className="text-sm font-medium">{title}</span>
                            </motion.a>
                        )
                    })
                }
            </motion.div>
        </div>
    )
}
