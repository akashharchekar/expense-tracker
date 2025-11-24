import React, { useState, useEffect } from 'react';
import { ModalWrapper, NeoInput, NeoButton } from './neo/NeoUI';
import { CATEGORIES, CURRENCIES, formatAmount, numberToWords } from '../utils/constants';

const AddTransactionModal = ({ isOpen, onClose, onAdd, wallets, currency }) => {
    const [amount, setAmount] = useState('');
    const [text, setText] = useState('');
    const [walletId, setWalletId] = useState('');
    const [type, setType] = useState('expense');
    const [category, setCategory] = useState('food');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [isRecurring, setIsRecurring] = useState(false);

    useEffect(() => {
        if (wallets.length > 0 && !walletId) setWalletId(wallets[0].id)
    }, [wallets, walletId]);

    const handleSubmit = () => {
        onAdd({ text, amount: parseFloat(amount), type, walletId, category, date, isRecurring });
        setAmount('');
        setText('');
        setDate(new Date().toISOString().split('T')[0]);
        setIsRecurring(false);
    };

    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title="Add a transaction">
            <div className="mb-8">
                <div className="flex mb-6 bg-[#1a1a1a] p-1">
                    <button onClick={() => setType('expense')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest ${type === 'expense' ? 'bg-white text-black' : 'text-zinc-500'}`}>Expense</button>
                    <button onClick={() => setType('income')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest ${type === 'income' ? 'bg-white text-black' : 'text-zinc-500'}`}>Income</button>
                </div>
                <div className="text-center py-8 border-2 border-[#222] mb-6">
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-2">How much?</p>
                    <div className="flex justify-center items-center">
                        <span className="text-2xl text-zinc-500 font-mono mr-2">{CURRENCIES[currency].symbol}</span>
                        <input 
                            type="text" 
                            value={formatAmount(amount)} 
                            onChange={e => setAmount(e.target.value.replace(/[^0-9.]/g, ''))} 
                            className="bg-transparent text-5xl font-black text-white text-center w-48 focus:outline-none placeholder:text-zinc-800 font-mono" 
                            placeholder="0" 
                            autoFocus 
                        />
                    </div>
                    {amount && (
                        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-2">
                            {numberToWords(Math.floor(amount))}
                        </p>
                    )}
                </div>
                <NeoInput label="Anything you want to remember? (optional)" value={text} onChange={e => setText(e.target.value)} placeholder="Notes" />
                <div className="mb-4">
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 ml-1">When did this happen?</label>
                    <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-[#0a0a0a] border-2 border-[#222] p-4 pr-8 text-white font-bold font-mono focus:border-white focus:outline-none transition-colors" />
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Pick a category</label>
                        <select value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-[#0a0a0a] border-2 border-[#222] p-4 pr-8 text-white text-xs font-bold uppercase focus:outline-none">
                            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Choose wallet</label>
                        <select value={walletId} onChange={e => setWalletId(e.target.value)} className="w-full bg-[#0a0a0a] border-2 border-[#222] p-4 pr-8 text-white text-xs font-bold uppercase focus:outline-none">
                            {wallets.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                        </select>
                    </div>
                </div>
                <div className="mb-6">
                    <label className="flex items-center gap-3 cursor-pointer select-none">
                        <div className="relative">
                            <input 
                                type="checkbox" 
                                checked={isRecurring}
                                onChange={e => setIsRecurring(e.target.checked)}
                                className="peer sr-only" 
                            />
                            <div className="w-6 h-6 border-2 border-[#444] bg-[#0a0a0a] peer-checked:bg-white peer-checked:border-white transition-all flex items-center justify-center">
                                {isRecurring && (
                                    <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </div>
                        </div>
                        <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Repeat this automatically</span>
                    </label>
                </div>
                <NeoButton onClick={handleSubmit} className="w-full py-5" variant="primary">Confirm</NeoButton>
            </div>
        </ModalWrapper>
    );
};

export default AddTransactionModal;
