import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <div className="pb-24 pt-16 px-6">
            {/* Footer Content - Left Aligned */}
            <div className="space-y-3">
                {/* Made with Love - Larger and Bolder */}
                <div className="flex items-center gap-2">
                    <span className="text-zinc-400 text-base font-semibold tracking-wide">Made with</span>
                    <Heart 
                        size={18} 
                        className="text-rose-500 fill-rose-500" 
                    />
                </div>

                {/* Crafted By - Left Aligned */}
                <div>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                        Crafted by{' '}
                        <span className="text-white font-semibold">Akash Harchekar</span>
                        {' '}in chaos of life
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Footer;
