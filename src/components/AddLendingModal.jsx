import React, { useState, useEffect } from 'react';
import { ModalWrapper, NeoInput, NeoButton } from './neo/NeoUI';

const AddLendingModal = ({ isOpen, onClose, onAdd, wallets }) => {
    const [person, setPerson] = useState('');
    const [phone, setPhone] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('lent');
    const [walletId, setWalletId] = useState('');

    useEffect(() => {
        if (wallets.length > 0 && !walletId) setWalletId(wallets[0].id)
    }, [wallets, walletId]);

    const handleSubmit = () => {
        onAdd({ person, phone, amount: parseFloat(amount), type, date: new Date().toLocaleDateString(), createdAt: Date.now(), repayments: [], walletId });
        setPerson('');
        setPhone('');
        setAmount('');
    };

    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title="Record a lending">
            <div className="mb-6 flex gap-4">
                <button onClick={() => setType('lent')} className={`flex-1 py-6 border-2 text-xs font-black uppercase tracking-widest ${type === 'lent' ? 'border-emerald-500 text-emerald-500 bg-emerald-900/20' : 'border-[#222] text-zinc-600'}`}>I gave</button>
                <button onClick={() => setType('borrowed')} className={`flex-1 py-6 border-2 text-xs font-black uppercase tracking-widest ${type === 'borrowed' ? 'border-rose-500 text-rose-500 bg-rose-900/20' : 'border-[#222] text-zinc-600'}`}>I took</button>
            </div>
            <NeoInput label="Person Name" value={person} onChange={e => setPerson(e.target.value)} placeholder="Person’s name" />
            <NeoInput label="Phone Number (Optional)" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91..." numeric maxLength={10} />
            <NeoInput label="Amount" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" isAmount />
            <div className="mb-6">
                <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 ml-1">{type === 'lent' ? 'Source (From)' : 'Deposit To'}</label>
                <select value={walletId} onChange={e => setWalletId(e.target.value)} className="w-full bg-[#0a0a0a] border-2 border-[#222] p-4 pr-8 text-white font-bold font-mono focus:border-white focus:outline-none transition-colors">
                    {wallets.map(w => (<option key={w.id} value={w.id}>{w.name} (Bal: {w.balance})</option>))}
                </select>
            </div>
            <NeoButton onClick={handleSubmit} className="w-full mt-4 py-5" variant="primary">Save Record</NeoButton>
        </ModalWrapper>
    );
};

export default AddLendingModal;
