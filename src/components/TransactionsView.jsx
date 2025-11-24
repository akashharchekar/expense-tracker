import React from 'react';
import SectionHeader from './SectionHeader';
import CategoryIcon from './CategoryIcon';

export default function TransactionsView({ transactions, wallets, currency }) {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <SectionHeader title="All Transactions" />
            <div className="space-y-3">
                {transactions.map((t) => (
                    <div key={t.id} className="bg-[#1c1c1e] p-4 rounded-2xl flex items-center justify-between border border-white/5">
                        <div className="flex items-center gap-4">
                            <CategoryIcon category={t.category} />
                            <div>
                                <p className="font-bold text-white">{t.title}</p>
                                <p className="text-xs text-zinc-500">{t.date} • {wallets.find(w => w.id === t.walletId)?.name || 'Wallet'}</p>
                            </div>
                        </div>
                        <span className={`font-bold ${t.type === 'income' ? 'text-emerald-400' : 'text-white'}`}>
                            {t.type === 'income' ? '+' : '-'} {currency} {Math.abs(t.amount)}
                        </span>
                    </div>
                ))}
                {transactions.length === 0 && (
                    <div className="text-center py-12 text-zinc-600">No transactions found</div>
                )}
            </div>
        </div>
    );
}
