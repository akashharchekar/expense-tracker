import React from 'react';

export default function SectionHeader({ title, subtitle, action }) {
    return (
        <div className="mb-6 pl-1 flex justify-between items-end">
            <div>
                <h2 className="text-white font-bold text-xl tracking-tight font-display uppercase">{title}</h2>
                {subtitle && <p className="text-zinc-500 text-[10px] font-bold tracking-[0.2em] uppercase mt-1.5">{subtitle}</p>}
            </div>
            {action}
        </div>
    );
}
