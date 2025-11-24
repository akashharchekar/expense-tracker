import React from 'react';
import {
    ShoppingBag, Coffee, Car, Zap,
    Film, Activity, Home, AlertCircle
} from 'lucide-react';

const CATEGORIES = [
    { id: 'food', name: 'FOOD', icon: Coffee, color: '#e11d48' },
    { id: 'shopping', name: 'SHOPPING', icon: ShoppingBag, color: '#0891b2' },
    { id: 'transport', name: 'TRAVEL', icon: Car, color: '#d97706' },
    { id: 'bills', name: 'BILLS', icon: Zap, color: '#eab308' },
    { id: 'entertainment', name: 'FUN', icon: Film, color: '#9333ea' },
    { id: 'health', name: 'HEALTH', icon: Activity, color: '#10b981' },
    { id: 'rent', name: 'RENT', icon: Home, color: '#6366f1' },
    { id: 'other', name: 'OTHER', icon: AlertCircle, color: '#64748b' },
];

export default function CategoryIcon({ categoryId, size = 20 }) {
    const cat = CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[7];
    const Icon = cat.icon;
    return (
        <div
            className="rounded-full flex items-center justify-center relative overflow-hidden shadow-inner"
            style={{
                backgroundColor: '#1c1c1f',
                width: size * 2.4,
                height: size * 2.4,
                color: cat.color,
                border: `1px solid ${cat.color}15`
            }}
        >
            <div className="absolute inset-0 opacity-10" style={{ backgroundColor: cat.color }}></div>
            <Icon size={size} strokeWidth={2.5} />
        </div>
    );
}

export { CATEGORIES };
