import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function CredCard({ children, className, onClick, noPadding = false, delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay, ease: "easeOut" }}
            onClick={onClick}
            className={cn(
                "group relative rounded-[1.5rem] transition-all duration-300",
                onClick && "cursor-pointer active:scale-[0.98]",
                className
            )}
        >
            {/* Gradient Border */}
            <div className="absolute -inset-[1px] bg-gradient-to-b from-white/10 to-transparent rounded-[1.5rem] opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className={cn(
                "relative bg-[#151517] rounded-[1.5rem] h-full w-full border border-white/[0.03] shadow-2xl overflow-hidden",
                !noPadding && "p-6"
            )}>
                {/* Inner Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                {children}
            </div>
        </motion.div>
    );
}
