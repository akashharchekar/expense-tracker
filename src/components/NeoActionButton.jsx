import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function NeoActionButton({ children, onClick, className, ...props }) {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
                "relative w-full h-14 overflow-hidden rounded-xl bg-white group",
                className
            )}
            {...props}
        >
            {/* Technical markings */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-black m-1.5 opacity-50" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-black m-1.5 opacity-50" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-black m-1.5 opacity-50" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-black m-1.5 opacity-50" />

            {/* Hover fill effect */}
            <div className="absolute inset-0 bg-zinc-100 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />

            {/* Content */}
            <div className="relative z-10 flex items-center justify-center gap-2 h-full">
                <span className="font-black text-black text-sm uppercase tracking-[0.2em] group-hover:tracking-[0.25em] transition-all duration-300">
                    {children}
                </span>
                <div className="w-1 h-1 bg-black rounded-full animate-pulse" />
            </div>
        </motion.button>
    );
}
