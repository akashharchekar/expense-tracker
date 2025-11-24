import React from 'react';
import { Pencil, Landmark, Banknote } from 'lucide-react';
import { SectionHeader } from './neo/NeoUI';
import CreditCardDisplay from './CreditCardDisplay';
import Footer from './Footer';
import { formatCurrency } from '../utils/constants';

const WalletView = ({ wallets, onDelete, onEdit, currency }) => {
    const totalAssets = wallets.filter(w => w.type === 'bank' || w.type === 'cash').reduce((sum, w) => sum + (parseFloat(w.balance) || 0), 0);
    
    // Map card index to design
    const getCardDesign = (index) => {
        const designs = ['design-1', 'design-2', 'design-3', 'design-4', 'design-5'];
        return designs[index % designs.length];
    };

    return (
        <div className="pb-32 pt-12">
            <SectionHeader title="Your accounts" />
            {wallets.length === 0 ? (
                <div className="text-center py-16 border-2 border-dashed border-[#222] mb-8">
                    <p className="text-xs font-mono text-zinc-600 uppercase mb-4 max-w-xs mx-auto">Add your bank accounts or cash so everything feels organized in one spot.</p>
                    <button onClick={() => onEdit(null)} className="text-white text-xs font-bold uppercase tracking-widest border-b border-white pb-1">Add an account</button>
                </div>
            ) : (
                <>
                    <div className="bg-zinc-900 p-8 border-2 border-zinc-800 mb-10">
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Total Liquidity</p>
                        <h2 className="text-4xl font-black text-white tracking-tighter font-heading">{formatCurrency(totalAssets, currency)}</h2>
                    </div>
                    
                    {wallets.filter(w => w.type === 'credit_card').length > 0 && (
                        <div className="mb-10">
                            <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-4 pl-1">Credit Instruments</h3>
                            <div className="flex gap-4 overflow-x-auto pb-4 px-4 custom-scrollbar">
                                {wallets.filter(w => w.type === 'credit_card').map((w, index) => (
                                    <div key={w.id} className="relative min-w-[320px] h-[200px]">
                                        <CreditCardDisplay
                                            bankName={w.bankName || w.name}
                                            cardNumber={`VISA 1234 56XX XXXX ${w.cardNumber?.slice(-4) || '2022'}`}
                                            holderName={w.name}
                                            designId={getCardDesign(index)}
                                            className="w-full h-full"
                                        />
                                        <button 
                                            onClick={() => onEdit(w)} 
                                            className="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors z-10"
                                        >
                                            <Pencil size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-4 px-4">Accounts</h3>
                    <div className="space-y-4">
                        {wallets.filter(w => w.type !== 'credit_card').map(w => (
                            <div key={w.id} className="bg-[#0f0f0f] border border-[#222] p-5 flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-[#181818] flex items-center justify-center border border-[#333]">{w.type === 'bank' ? <Landmark size={18} className="text-zinc-400" /> : <Banknote size={18} className="text-emerald-500" />}</div>
                                    <div><h4 className="font-bold text-white text-sm uppercase tracking-wider">{w.name}</h4><p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mt-0.5 font-mono">{w.type === 'bank' ? `••• ${w.accountNumber.slice(-4)}` : 'CASH'}</p></div>
                                </div>
                                <div className="text-right flex items-center gap-4"><p className="font-bold text-white font-mono">{formatCurrency(w.balance, currency)}</p><button onClick={() => onEdit(w)} className="text-zinc-600 hover:text-white"><Pencil size={14} /></button></div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default WalletView;
