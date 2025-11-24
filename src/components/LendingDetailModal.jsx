import React, { useState, useEffect } from 'react';
import { Pencil, MessageSquare, Banknote, X, Trash2 } from 'lucide-react';
import { ModalWrapper, NeoButton } from './neo/NeoUI';
import { PAYMENT_MODES, formatCurrency } from '../utils/constants';

const LendingDetailModal = ({ isOpen, onClose, lending, onAddRepayment, onDeleteConfirm, onUpdatePerson, currency }) => {
    const [repayAmount, setRepayAmount] = useState('');
    const [mode, setMode] = useState('gpay');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [note, setNote] = useState('');
    const [showAdd, setShowAdd] = useState(false);
    const [isEditingPerson, setIsEditingPerson] = useState(false);
    const [personDetails, setPersonDetails] = useState({ name: '', phone: '' });

    useEffect(() => { if (lending) setPersonDetails({ name: lending.person, phone: lending.phone || '' }); }, [lending]);
    if (!isOpen || !lending) return null;

    const handleRepay = () => {
        if (!repayAmount) return;
        onAddRepayment(lending, { amount: parseFloat(repayAmount), mode, date: new Date(date).toLocaleDateString(), isoDate: date, note, timestamp: Date.now() });
        setRepayAmount(''); setNote(''); setDate(new Date().toISOString().split('T')[0]); setShowAdd(false);
    };

    const handleUpdatePerson = () => { onUpdatePerson(lending.id, personDetails); setIsEditingPerson(false); };
    const totalRepaid = (lending.repayments || []).reduce((acc, r) => acc + r.amount, 0);
    const remaining = lending.amount; // lending.amount in DB is current balance.

    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title="Debt Details">
            {/* --- Top Card: Stats --- */}
            <div className="bg-[#1a1a1a] p-6 border border-[#333] mb-8">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-1">Remaining</p>
                        <p className={`text-3xl font-black ${lending.type === 'lent' ? 'text-emerald-500' : 'text-rose-500'}`}>{formatCurrency(remaining, currency)}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-1">Paid</p>
                        <p className="text-xl font-bold text-white font-mono">{formatCurrency(totalRepaid, currency)}</p>
                    </div>
                </div>
                <div className="h-px w-full bg-[#333] my-4"></div>
                <div className="flex justify-between items-center relative group">
                    {isEditingPerson ? (
                        <div className="flex gap-2 w-full animate-in fade-in">
                            <input className="bg-black border border-[#333] px-2 text-white text-xs font-bold flex-1" value={personDetails.name} onChange={e => setPersonDetails({ ...personDetails, name: e.target.value })} />
                            <button onClick={handleUpdatePerson} className="text-xs text-emerald-500 font-bold uppercase">Save</button>
                        </div>
                    ) : (
                        <>
                            <div>
                                <h2 className="text-white font-bold text-lg uppercase tracking-wide flex items-center gap-2">
                                    {lending.person} <button onClick={() => setIsEditingPerson(true)} className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-white"><Pencil size={12} /></button>
                                </h2>
                                {lending.phone && <p className="text-zinc-500 text-[10px] font-mono tracking-widest">{lending.phone}</p>}
                            </div>
                            <p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Started {lending.date}</p>
                        </>
                    )}
                </div>
            </div>

            {/* --- Timeline --- */}
            <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4 pl-1">Timeline</h3>
            <div className="space-y-2 mb-8 max-h-48 overflow-y-auto custom-scrollbar">
                {/* Fix for White Screen: Safe access with slice check */}
                {lending.repayments && lending.repayments.length > 0 ? lending.repayments.slice().reverse().map((r, idx) => (
                    <div key={idx} className="bg-[#0a0a0a] p-4 border border-[#222] group hover:border-[#333] transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-[#222] flex items-center justify-center rounded-full">{React.createElement(PAYMENT_MODES.find(m => m.id === r.mode)?.icon || Banknote, { size: 14, className: 'text-white' })}</div>
                                <div><p className="text-xs font-bold text-white">{r.date}</p><p className="text-[8px] font-black text-zinc-600 uppercase tracking-wider">{PAYMENT_MODES.find(m => m.id === r.mode)?.name || 'Payment'}</p></div>
                            </div>
                            <p className="text-emerald-500 font-bold font-mono">+{formatCurrency(r.amount, currency)}</p>
                        </div>
                        {r.note && <div className="pl-11"><p className="text-[10px] text-zinc-400 italic flex items-start gap-1"><MessageSquare size={10} className="mt-0.5" /> "{r.note}"</p></div>}
                    </div>
                )) : <p className="text-center text-zinc-700 text-xs uppercase py-4">No Activity</p>}
            </div>

            {/* --- Bottom Actions (Screenshot Match) --- */}
            <div className="pt-4 mt-auto border-t border-[#222] bg-[#0f0f0f]">
                {showAdd ? (
                    <div className="animate-in slide-in-from-bottom-2 bg-[#1a1a1a] p-4 border border-[#333] mb-4">
                        {/* ... Add Payment Form ... */}
                        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 custom-scrollbar">{PAYMENT_MODES.map(m => (<button key={m.id} onClick={() => setMode(m.id)} className={`px-3 py-2 text-[10px] font-bold uppercase border whitespace-nowrap ${mode === m.id ? 'bg-white text-black border-white' : 'border-[#444] text-zinc-500'}`}>{m.name}</button>))}</div>
                        <div className="grid grid-cols-2 gap-3 mb-3">
                            <div><label className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Date</label><input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-black border border-[#444] p-2 text-white text-xs font-bold uppercase focus:outline-none" /></div>
                            <div><label className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Amount</label><input type="number" value={repayAmount} onChange={e => setRepayAmount(e.target.value)} className="w-full bg-black border border-[#444] p-2 text-white text-xs font-mono focus:outline-none" placeholder="0.00" autoFocus /></div>
                        </div>
                        <div className="mb-4"><p className="text-[10px] text-zinc-500 mb-2">This will update your balance and close things out.</p><input type="text" value={note} onChange={e => setNote(e.target.value)} className="w-full bg-black border border-[#444] p-2 text-white text-xs placeholder:text-zinc-700 focus:outline-none" placeholder="Add a note (optional)..." /></div>
                        <div className="flex gap-2"><NeoButton onClick={handleRepay} className="flex-1 py-3" variant="primary">Mark as settled</NeoButton><button onClick={() => setShowAdd(false)} className="px-4 bg-[#222] text-white font-bold rounded hover:bg-[#333]"><X size={16} /></button></div>
                    </div>
                ) : (
                    <div className="flex gap-3">
                        {/* Large White Add Payment Button */}
                        <button
                            onClick={() => setShowAdd(true)}
                            className="flex-1 bg-white text-black font-black uppercase tracking-[0.15em] text-sm py-5 shadow-lg hover:bg-zinc-200 active:scale-95 transition-all border-2 border-white"
                        >
                            Settle
                        </button>
                        {/* Square Red Delete Button */}
                        <button
                            onClick={() => {
                                // Use window.confirm inside this handler or trigger modal
                                // Since we want "popup about do i want to delete", we use the prop onDelete which triggers the confirmation modal in App.jsx
                                onDeleteConfirm(lending.id);
                                // Note: We do NOT close here immediately, we let the confirmation modal handle the flow, but for UI responsiveness we might close this detail modal if the confirm modal is external.
                                // In App.jsx structure, onDeleteConfirm is passed as onDelete here.
                                onClose();
                            }}
                            className="w-[60px] flex items-center justify-center bg-[#2b1212] border-2 border-[#5c1e1e] text-[#ff4d4d] shadow-[4px_4px_0px_0px_#5c1e1e] hover:bg-[#3d1a1a] active:translate-y-1 active:shadow-none transition-all"
                        >
                            <Trash2 size={24} />
                        </button>
                    </div>
                )}
            </div>
        </ModalWrapper>
    );
};

export default LendingDetailModal;
