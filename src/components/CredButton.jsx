import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function CredButton({ children, onClick, variant = 'primary', className, icon: Icon }) {
    const variants = {
        primary: "bg-white text-black hover:bg-zinc-200",
        secondary: "bg-zinc-800 text-white hover:bg-zinc-700",
        outline: "bg-transparent border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500",
        danger: "bg-rose-500/10 text-rose-500 border border-rose-500/20 hover:bg-rose-500/20"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={cn(
                "w-full py-4 px-6 rounded-2xl font-bold uppercase tracking-[0.15em] text-xs transition-all flex items-center justify-center gap-2",
                variants[variant],
                className
            )}
        >
            {Icon && <Icon size={16} />}
            {children}
        </motion.button>
    );
}
