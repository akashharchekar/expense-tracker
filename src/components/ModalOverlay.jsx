import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ModalOverlay({ children, onClose }) {
    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-end"
            >
                <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="bg-[#121214] w-full rounded-t-[2.5rem] p-8 border-t border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar"
                >
                    <div className="flex justify-center mb-8" onClick={onClose}>
                        <div className="w-12 h-1.5 bg-zinc-800 rounded-full cursor-pointer hover:bg-zinc-700 transition-colors"></div>
                    </div>
                    {children}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
