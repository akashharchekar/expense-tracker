import React from 'react';
import { Pencil } from 'lucide-react';
import creditCard1 from '../assets/Credit cards01.svg';
import creditCard2 from '../assets/Credit cards02.svg';
import creditCard3 from '../assets/Credit cards03.svg';
import creditCard4 from '../assets/Credit cards04.svg';
import creditCard5 from '../assets/Credit cards05.svg';

// Credit card design templates with imported SVGs
const CARD_DESIGNS = [
    { id: 'design-1', name: 'HDFC Business', svg: creditCard1, color: '#1a1a1a' },
    { id: 'design-2', name: 'Kotak Mahindra', svg: creditCard2, color: '#4a1a1a' },
    { id: 'design-3', name: 'Axis Flipkart', svg: creditCard3, color: '#8b0051' },
    { id: 'design-4', name: 'ICICI Amazon', svg: creditCard4, color: '#c44536' },
    { id: 'design-5', name: 'SBI SimplyClick', svg: creditCard5, color: '#0066cc' },
];

const CreditCardDisplay = ({ 
    bankName = 'BANK NAME',
    cardNumber = '1234 56XX XXXX 2022',
    holderName = 'Card Holder',
    designId = 'design-1',
    className = ''
}) => {
    const design = CARD_DESIGNS.find(d => d.id === designId) || CARD_DESIGNS[0];

    return (
        <div className={`relative ${className}`}>
            {/* SVG Background as image */}
            <img 
                src={design.svg}
                alt={design.name}
                className="w-full h-full object-cover rounded-lg"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                {/* Bank Name */}
                <div>
                    <h3 className="text-sm font-black uppercase tracking-wider">
                        {bankName}
                    </h3>
                </div>

                {/* Card Number */}
                <div className="flex-1 flex items-center">
                    <p className="text-lg font-mono tracking-widest">
                        {cardNumber}
                    </p>
                </div>

                {/* Holder Name */}
                <div>
                    <p className="text-sm font-bold uppercase tracking-wide">
                        {holderName}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CreditCardDisplay;
export { CARD_DESIGNS };
