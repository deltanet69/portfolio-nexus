import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Button({ isActive, toggleMenu, top, right }: { isActive: boolean, toggleMenu: () => void, top: number, right: number }) {
    return (
        <div
            className="fixed z-[100] w-[56px] h-[56px] rounded-full cursor-pointer overflow-hidden shadow-xl shadow-black/20 bg-[#1A1A1A] transition-all duration-300"
            style={{ top: `${top}px`, right: `${right}px` }}
        >
            <motion.div
                className="relative w-full h-full"
                animate={{ top: isActive ? "-100%" : "0%" }}
                transition={{ duration: 0.5, type: "tween", ease: [0.76, 0, 0.24, 1] }}
            >
                <div
                    className="w-full h-full bg-[#FD0001] flex items-center justify-center hover:bg-[#c51717] transition-colors duration-300"
                    onClick={() => { toggleMenu() }}
                >
                    <PerspectiveIcon icon={Menu} />
                </div>
                <div
                    className="w-full h-full bg-[#FD0001] flex items-center justify-center hover:bg-[#c51717] transition-colors duration-300"
                    onClick={() => { toggleMenu() }}
                >
                    <PerspectiveIcon icon={X} />
                </div>
            </motion.div>
        </div>
    )
}

function PerspectiveIcon({ icon: Icon }: { icon: any }) {
    return (
        <div className="flex flex-col justify-center items-center w-full h-full transform-style-3d transition-transform duration-700 hover:rotate-x-90 group relative">
            <Icon className="w-6 h-6 text-white transition-all group-hover:-translate-y-full group-hover:opacity-0" />
            <Icon className="absolute w-6 h-6 text-white origin-bottom rotate-x-[-90deg] translate-y-full opacity-0 transition-all group-hover:rotate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
        </div>
    )
}
