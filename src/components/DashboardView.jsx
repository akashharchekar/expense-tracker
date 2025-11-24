import React from 'react';
import { ArrowDownLeft, ArrowUpRight, Scan, Coffee, Clock, Edit2 } from 'lucide-react';
import { SectionHeader } from './neo/NeoUI';
import { CATEGORIES, formatCurrency } from '../utils/constants';
import Footer from './Footer';
import DateTimeHeader from './DateTimeHeader';

const DashboardView = ({ total, income, expense, transactions, budgets, onDelete, onEdit, onOpenAdd, onViewScheduled, currency, profile }) => {
    const completedTransactions = transactions.filter(t => t.status !== 'scheduled');
    const scheduledCount = transactions.filter(t => t.status === 'scheduled').length;

    return (
        <div className="pb-32">
            <DateTimeHeader />
            <div className="bg-[#18181b] p-8 border-2 border-[#333] mb-8 relative">
                <div className="absolute top-4 right-4 animate-pulse"><div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></div></div>
                <p className="text-zinc-500 text-xs font-mono font-bold tracking-widest uppercase mb-2">Your total balance</p>
                <h1 className="text-5xl font-black text-white tracking-tighter mb-2 leading-none font-heading">{formatCurrency(total, currency)}</h1>
                <p className="text-zinc-600 text-[10px] font-mono font-bold uppercase tracking-widest mb-8">Everything you've added so far, all in one place.</p>
                <div className="grid grid-cols-2 gap-4 pt-6 border-t-2 border-[#222] border-dashed">
                    <div>
                        <div className="flex items-center gap-2 mb-1 text-emerald-500"><ArrowDownLeft size={16} /><span className="text-[10px] font-black uppercase tracking-widest">In</span></div>
                        <p className="text-xl font-bold text-white font-mono">{formatCurrency(income, currency)}</p>
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1 text-rose-500"><ArrowUpRight size={16} /><span className="text-[10px] font-black uppercase tracking-widest">Out</span></div>
                        <p className="text-xl font-bold text-white font-mono">{formatCurrency(expense, currency)}</p>
                    </div>
                </div>
            </div>

            {/* Scheduled Transactions Link */}
            {scheduledCount > 0 && (
                <button 
                    onClick={onViewScheduled}
                    className="w-full bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-2 border-emerald-500/20 p-4 mb-8 hover:border-emerald-500/40 transition-colors group"
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                                <Clock size={18} className="text-emerald-500" />
                            </div>
                            <div className="text-left">
                                <h3 className="text-white font-bold text-sm uppercase tracking-wider">Scheduled Transactions</h3>
                                <p className="text-zinc-500 text-[10px] font-mono font-bold uppercase tracking-widest mt-1">
                                    {scheduledCount} upcoming {scheduledCount === 1 ? 'transaction' : 'transactions'}
                                </p>
                            </div>
                        </div>
                        <div className="text-emerald-500 group-hover:translate-x-1 transition-transform">→</div>
                    </div>
                </button>
            )}

            <SectionHeader title="What's happened lately" className="tracking-widest" />
            <div className="space-y-3">
                {completedTransactions.length === 0 && (
                    <div className="text-center py-16 border-2 border-dashed border-[#222]">
                        <Scan size={32} className="mx-auto mb-4 text-zinc-700" />
                        <p className="text-xs font-mono text-zinc-600 uppercase mb-4">No activity yet. Add your first income or expense — it only takes a moment.</p>
                        <button onClick={onOpenAdd} className="text-white text-xs font-bold uppercase tracking-widest border-b border-white pb-1">Add a transaction</button>
                    </div>
                )}
                {completedTransactions.map(t => (
                    <div key={t.id} className="group bg-[#0f0f0f] border border-[#222] p-4 flex items-center gap-4 hover:border-white/20 transition-colors relative">
                        <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: t.amount > 0 ? '#10b981' : '#e11d48' }}></div>
                        <div className="w-10 h-10 bg-[#1a1a1a] flex items-center justify-center border border-[#333]">
                            {React.createElement(CATEGORIES.find(c => c.id === t.category)?.icon || Coffee, { size: 18, className: 'text-white' })}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-white text-sm uppercase tracking-wider">{t.text}</h3>
                            <p className="text-[10px] font-mono text-zinc-500 mt-1">{t.date} • {t.category.toUpperCase()}</p>
                        </div>
                        <div className="text-right flex flex-col gap-2">
                            <p className={`font-bold font-mono text-sm ${t.amount > 0 ? 'text-emerald-500' : 'text-white'}`}>{t.amount > 0 ? '+' : ''}{formatCurrency(t.amount, currency)}</p>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                    onClick={() => onEdit(t)}
                                    className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase tracking-widest border border-[#333] hover:border-white px-2 py-1 transition-colors flex items-center gap-1"
                                >
                                    <Edit2 size={10} />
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

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default DashboardView;
