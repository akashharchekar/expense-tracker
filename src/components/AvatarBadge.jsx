import React from 'react';
import { Pencil } from 'lucide-react';
import avatar1 from '../assets/avatar-1.svg';
import avatar2 from '../assets/avatar-2.svg';
import avatar3 from '../assets/avatar-3.svg';
import avatar4 from '../assets/avatar-4.svg';

// Avatar options with colors and imported SVGs
const AVATARS = [
    { id: 'avatar-1', color: '#FFD700', name: 'Gold', svg: avatar1 },
    { id: 'avatar-2', color: '#00D4FF', name: 'Blue', svg: avatar2 },
    { id: 'avatar-3', color: '#FF00FF', name: 'Magenta', svg: avatar3 },
    { id: 'avatar-4', color: '#00FF88', name: 'Green', svg: avatar4 },
];

const AvatarBadge = ({ 
    avatarId = 'avatar-3', 
    joinedDate, 
    size = 'large', 
    showEdit = false, 
    onEdit 
}) => {
    const avatar = AVATARS.find(a => a.id === avatarId) || AVATARS[2];
    
    // Format the joined date
    const formatJoinedText = (date) => {
        if (!date) return 'JOINED IN MAY 2022';
        const d = new Date(date);
        const month = d.toLocaleString('en-US', { month: 'long' }).toUpperCase();
        const year = d.getFullYear();
        return `JOINED IN ${month} ${year}`;
    };

    const sizeClasses = {
        small: 'w-16 h-16',
        medium: 'w-24 h-24',
        large: 'w-32 h-32',
        xlarge: 'w-40 h-40'
    };

    return (
        <div className="relative inline-block">
            {/* Main circular badge */}
            <div className={`${sizeClasses[size]} relative`}>
                {/* Background circle with border */}
                <div className="absolute inset-0 rounded-full bg-black border-2 border-[#333]"></div>
                
                {/* Circular text using SVG */}
                <svg 
                    className="absolute inset-0 w-full h-full animate-spin-slow" 
                    viewBox="0 0 200 200"
                >
                    <defs>
                        <path
                            id={`circlePath-${avatarId}`}
                            d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                        />
                    </defs>
                    <text className="text-[10px] font-bold tracking-[0.3em] uppercase fill-zinc-400">
                        <textPath href={`#circlePath-${avatarId}`} startOffset="50%" textAnchor="middle">
                            {formatJoinedText(joinedDate)}
                        </textPath>
                    </text>
                </svg>

                {/* Inner colored circle with avatar */}
                <div 
                    className="absolute inset-0 m-auto rounded-full flex items-center justify-center"
                    style={{ 
                        width: '55%', 
                        height: '55%',
                        backgroundColor: avatar.color 
                    }}
                >
                    {/* Avatar image */}
                    <img 
                        src={avatar.svg} 
                        alt={avatar.name}
                        className="w-[70%] h-[70%] object-contain"
                    />
                </div>

                {/* Decorative sparkle */}
                <div className="absolute top-[30%] left-[30%] w-4 h-4">
                    <svg viewBox="0 0 16 16" className="w-full h-full">
                        <path
                            d="M8,0 L9,6 L16,8 L9,10 L8,16 L7,10 L0,8 L7,6 Z"
                            fill="white"
                            opacity="0.9"
                        />
                    </svg>
                </div>
            </div>

            {/* Edit button */}
            {showEdit && (
                <button
                    onClick={onEdit}
                    className="absolute bottom-0 right-0 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center border-4 border-black hover:bg-zinc-200 transition-colors shadow-lg"
                >
                    <Pencil size={16} strokeWidth={3} />
                </button>
            )}
        </div>
    );
};

export default AvatarBadge;
export { AVATARS };
