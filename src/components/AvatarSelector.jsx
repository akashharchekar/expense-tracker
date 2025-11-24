import React, { useState } from 'react';
import { ModalWrapper, NeoButton } from './neo/NeoUI';
import { AVATARS } from './AvatarBadge';

const AvatarSelector = ({ isOpen, onClose, currentAvatar, onSelect }) => {
    const [selectedAvatar, setSelectedAvatar] = useState(currentAvatar || 'avatar-3');

    const handleSave = () => {
        onSelect(selectedAvatar);
        onClose();
    };

    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title="Choose Your Avatar">
            <div className="mb-6">
                <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest text-center mb-8">
                    Pick an avatar that represents you
                </p>
                
                {/* Avatar grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    {AVATARS.map((avatar) => (
                        <button
                            key={avatar.id}
                            onClick={() => setSelectedAvatar(avatar.id)}
                            className={`relative p-6 border-2 transition-all ${
                                selectedAvatar === avatar.id
                                    ? 'border-white bg-[#1a1a1a]'
                                    : 'border-[#222] bg-[#0a0a0a] hover:border-[#444]'
                            }`}
                        >
                            {/* Avatar preview */}
                            <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center relative">
                                <div 
                                    className="w-full h-full rounded-full flex items-center justify-center overflow-hidden"
                                    style={{ backgroundColor: avatar.color }}
                                >
                                    {/* SVG as image */}
                                    <img 
                                        src={avatar.svg} 
                                        alt={avatar.name}
                                        className="w-16 h-16 object-contain"
                                    />
                                </div>
                                
                                {/* Selected indicator */}
                                {selectedAvatar === avatar.id && (
                                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                                        <div className="w-3 h-3 bg-black rounded-full" />
                                    </div>
                                )}
                            </div>
                            
                            {/* Avatar name */}
                            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-3 text-center">
                                {avatar.name}
                            </p>
                        </button>
                    ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                    <NeoButton 
                        onClick={onClose} 
                        className="flex-1 py-4" 
                        variant="secondary"
                    >
                        Cancel
                    </NeoButton>
                    <NeoButton 
                        onClick={handleSave} 
                        className="flex-1 py-4" 
                        variant="primary"
                    >
                        Save Avatar
                    </NeoButton>
                </div>
            </div>
        </ModalWrapper>
    );
};

export default AvatarSelector;
