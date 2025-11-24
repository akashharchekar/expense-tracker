import React from 'react';
import { Plus, X } from 'lucide-react';

export const NeoButton = ({ children, onClick, className = "", variant = "primary", disabled = false }) => {
    const baseStyles = "relative px-6 py-4 font-bold text-sm uppercase tracking-widest transition-all active:translate-y-1 active:shadow-none border-2";
    const variants = {
        primary: "bg-white text-black border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)]",
        secondary: "bg-[#1a1a1a] text-white border-[#333] shadow-[4px_4px_0px_0px_#000] hover:bg-[#222]",
        danger: "bg-[#2b1212] text-[#ff4d4d] border-[#5c1e1e] shadow-[4px_4px_0px_0px_#5c1e1e] hover:bg-[#3d1a1a]",
        ghost: "bg-transparent text-zinc-500 border-transparent shadow-none active:translate-y-0 hover:text-white"
    };
    return (
        <button onClick={onClick} disabled={disabled} className={`${baseStyles} ${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed active:translate-y-0' : ''}`}>
            {children}
        </button>
    );
};

export const NeoCard = ({ children, className = "", onClick }) => (
    <div onClick={onClick} className={`bg-[#121212] border border-[#2a2a2a] p-6 relative overflow-hidden ${onClick ? 'cursor-pointer hover:border-white/20 transition-colors' : ''} ${className}`} style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #222 1px, transparent 0)', backgroundSize: '24px 24px' }}>
        {children}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white/20"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-white/20"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-white/20"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white/20"></div>
    </div>
);

export const CredMainButton = ({ onClick }) => (
    <button
        onClick={onClick}
        className="w-16 h-16 bg-white border-2 border-white text-black flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] active:translate-y-1 active:shadow-none transition-all duration-300 group"
    >
        <Plus size={32} strokeWidth={3} className="group-hover:scale-110 transition-transform" />
    </button>
);

export const SectionHeader = ({ title, subtitle, action, className = "" }) => (
    <div className="mb-6 px-4 flex justify-between items-end">
        <div>
            <h2 className={`text-white font-bold text-2xl font-heading uppercase flex items-center gap-2 ${className || 'tracking-wide'}`}>
                <span className="w-2 h-6 bg-indigo-500 block"></span>
                {title}
            </h2>
            {subtitle && <p className="text-zinc-600 text-[10px] font-mono font-bold tracking-widest uppercase mt-1 pl-4">{subtitle}</p>}
        </div>
        {action}
    </div>
);

export const ModalWrapper = ({ isOpen, onClose, children, title }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/95 z-[60] flex items-end sm:items-center justify-center backdrop-blur-sm">
            <div className="bg-[#0f0f0f] w-full max-w-md rounded-t-[2rem] sm:rounded-[2rem] border border-[#222] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="p-6 border-b border-[#222] flex justify-between items-center bg-[#121212]">
                    <h3 className="text-white font-black uppercase tracking-widest text-sm">{title}</h3>
                    <button onClick={onClose} className="p-2 bg-[#222] hover:bg-white hover:text-black transition-colors rounded-full"><X size={16} /></button>
                </div>
                <div className="p-6 overflow-y-auto custom-scrollbar">{children}</div>
            </div>
        </div>
    );
};

import { formatAmount, numberToWords } from '../../utils/constants';

export const NeoInput = ({ label, value, onChange, type = "text", placeholder, autoFocus, numeric, maxLength, isAmount }) => {
    const handleChange = (e) => {
        let val = e.target.value;
        if (numeric || isAmount) val = val.replace(/[^0-9.]/g, '');
        if (maxLength && val.length > maxLength) val = val.slice(0, maxLength);
        onChange({ target: { value: val } });
    };

    return (
        <div className="mb-4">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 ml-1">{label}</label>
            <input
                type={type}
                value={isAmount ? formatAmount(value) : value}
                onChange={handleChange}
                className="w-full bg-[#0a0a0a] border-2 border-[#222] p-4 text-white font-bold font-mono focus:border-white focus:outline-none transition-colors placeholder:text-zinc-800"
                placeholder={placeholder}
                autoFocus={autoFocus}
            />
            {isAmount && value && (
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-2 ml-1">
                    {numberToWords(Math.floor(value))}
                </p>
            )}
        </div>
    );
};
