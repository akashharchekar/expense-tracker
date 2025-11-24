import React from 'react';
import { Plus, ChevronRight, Trash2 } from 'lucide-react';
import { SectionHeader, NeoButton } from './neo/NeoUI';
import Footer from './Footer';
import { formatCurrency } from '../utils/constants';

const LendingView = ({ lendings, onDeleteConfirm, onOpenAdd, onViewDetails, currency }) => {
    const net = lendings.reduce((acc, l) => acc + (l.type === 'lent' ? l.amount : -l.amount), 0);
    return (
        <div className="pb-32 pt-12">
            <SectionHeader title="Lendings" />
            {lendings.length === 0 ? (
                <div className="text-center py-16 border-2 border-dashed border-[#222] mb-8">
                    <p className="text-xs font-mono text-zinc-600 uppercase mb-4 max-w-xs mx-auto">Nothing here yet. Add someone you've given money to, or someone you borrowed from — it'll help you stay clear and stress-free.</p>
                    <button onClick={onOpenAdd} className="text-white text-xs font-bold uppercase tracking-widest border-b border-white pb-1">Add a lending</button>
                </div>
            ) : (
                <div className="bg-[#121212] p-8 border border-[#333] mb-8 relative overflow-hidden">
                    <div className="absolute -right-10 -top-10 w-40 h-40 border-[20px] border-[#1a1a1a] rounded-full opacity-50"></div>
                    <p className="text-zinc-500 text-xs font-mono font-bold uppercase tracking-widest mb-4">Net Position</p>
                    <h2 className={`text-5xl font-black tracking-tighter mb-8 font-heading ${net >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>{net >= 0 ? '+' : ''}{formatCurrency(net, currency)}</h2>
                    <NeoButton onClick={onOpenAdd} className="w-full py-4 text-center flex items-center justify-center gap-2" variant="primary"><Plus size={16} strokeWidth={3} /> Add Record</NeoButton>
                </div>
            )}
            <div className="space-y-4">
                {lendings.map(item => (
                    <div key={item.id} onClick={() => onViewDetails(item)} className="bg-[#0f0f0f] border border-[#222] p-5 flex justify-between items-center cursor-pointer hover:bg-[#161616] transition-colors group relative">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 ${item.type === 'lent' ? 'bg-emerald-900 text-emerald-400' : 'bg-rose-900 text-rose-400'}`}>{item.type === 'lent' ? 'OWES YOU' : 'YOU OWE'}</span>
                            </div>
                            <h4 className="font-bold text-white text-lg uppercase tracking-wide font-heading">{item.person}</h4>
                            <p className="text-[10px] font-mono text-zinc-600 mt-1">STARTED: {item.date}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className={`font-bold font-mono text-lg ${item.type === 'lent' ? 'text-emerald-500' : 'text-rose-500'}`}>{formatCurrency(item.amount, currency)}</span>
                            <ChevronRight size={16} className="text-zinc-700" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default LendingView;
