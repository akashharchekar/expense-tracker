import React from 'react';
import { ArrowLeft, Calendar, Clock, Coffee } from 'lucide-react';
import { SectionHeader } from './neo/NeoUI';
import { CATEGORIES, formatCurrency } from '../utils/constants';

const ScheduledTransactionsView = ({ transactions, onBack, onEdit, onDelete, currency }) => {
    const scheduledTransactions = transactions.filter(t => t.status === 'scheduled');

    return (
        <div className="pb-32 pt-12">
            {/* Header with Back Button */}
            <div className="mb-8 flex items-center gap-4">
                <button 
                    onClick={onBack}
                    className="w-12 h-12 bg-[#18181b] border-2 border-[#333] flex items-center justify-center hover:border-white/20 transition-colors group"
                >
                    <ArrowLeft size={20} className="text-white group-hover:text-emerald-500 transition-colors" />
                </button>
                <div className="flex-1">
                    <h1 className="text-2xl font-black text-white tracking-tighter font-heading">Scheduled Transactions</h1>
                    <p className="text-zinc-500 text-[10px] font-mono font-bold uppercase tracking-widest mt-1">
                        Auto-add or deduct transactions
                    </p>
                </div>
            </div>

            {/* Info Card */}
            <div className="bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border-2 border-emerald-500/20 p-6 mb-8">
                <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 mt-1">
                        <Clock size={18} className="text-emerald-500" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-2">Automatic Processing</h3>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                            These transactions will be automatically processed on their scheduled dates. Your wallet balance will be updated accordingly.
                        </p>
                    </div>
                </div>
            </div>

            {/* Scheduled Transactions List */}
            <SectionHeader title="Upcoming Transactions" className="tracking-widest" />
            <div className="space-y-3">
                {scheduledTransactions.length === 0 && (
                    <div className="text-center py-16 border-2 border-dashed border-[#222]">
                        <Calendar size={32} className="mx-auto mb-4 text-zinc-700" />
                        <p className="text-xs font-mono text-zinc-600 uppercase mb-4">
                            No scheduled transactions yet. Schedule future income or expenses to automate your tracking.
                        </p>
                        <button onClick={onBack} className="text-white text-xs font-bold uppercase tracking-widest border-b border-white pb-1">
                            Go back
                        </button>
                    </div>
                )}
                {scheduledTransactions.map(t => (
                    <div key={t.id} className="group bg-[#0f0f0f] border border-[#222] p-4 flex items-center gap-4 hover:border-emerald-500/30 transition-colors relative">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 to-blue-500"></div>
                        <div className="w-10 h-10 bg-[#1a1a1a] flex items-center justify-center border border-[#333]">
                            {React.createElement(CATEGORIES.find(c => c.id === t.category)?.icon || Coffee, { size: 18, className: 'text-emerald-500' })}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-white text-sm uppercase tracking-wider">{t.text}</h3>
                            <div className="flex items-center gap-2 mt-1">
                                <Calendar size={10} className="text-zinc-500" />
                                <p className="text-[10px] font-mono text-zinc-500">
                                    {t.date} • {t.category.toUpperCase()}
                                </p>
                            </div>
                            <div className="mt-2 inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1">
                                <Clock size={10} className="text-emerald-500" />
                                <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Scheduled</span>
                            </div>
                        </div>
                        <div className="text-right flex flex-col gap-2">
                            <p className={`font-bold font-mono text-sm ${t.amount > 0 ? 'text-emerald-500' : 'text-white'}`}>
                                {t.amount > 0 ? '+' : ''}{formatCurrency(t.amount, currency)}
                            </p>
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => onEdit(t)}
                                    className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase tracking-widest border border-[#333] hover:border-white px-2 py-1 transition-colors"
                                >
                                    Edit
                                </button>
                                <button 
                                    onClick={() => onDelete(t.id)}
                                    className="text-[9px] font-bold text-zinc-500 hover:text-rose-500 uppercase tracking-widest border border-[#333] hover:border-rose-500 px-2 py-1 transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ScheduledTransactionsView;
