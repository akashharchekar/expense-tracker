import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { ModalWrapper, NeoInput, NeoButton } from './neo/NeoUI';

const WalletModal = ({ isOpen, onClose, onSave, initialData, onDelete }) => {
    const [name, setName] = useState('');
    const [type, setType] = useState('bank');
    const [balance, setBalance] = useState('');
    const [details, setDetails] = useState({ acc: '', ifsc: '', bank: '', card: '' });

    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '');
            setType(initialData.type || 'bank');
            setBalance(initialData.balance || '');
            setDetails({ acc: initialData.accountNumber || '', ifsc: initialData.ifsc || '', bank: initialData.bankName || '', card: initialData.cardNumber || '' });
        } else {
            setName('');
            setType('bank');
            setBalance('');
            setDetails({ acc: '', ifsc: '', bank: '', card: '' });
        }
    }, [initialData, isOpen]);

    const handleSubmit = () => {
        onSave({ name, type, balance: parseFloat(balance), accountNumber: details.acc, ifsc: details.ifsc, bankName: details.bank, cardNumber: details.card });
        onClose();
    };

    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Account' : 'Add Account'}>
            <div className="flex bg-[#1a1a1a] p-1 mb-6">{['bank', 'credit_card', 'cash'].map(t => (<button key={t} onClick={() => setType(t)} className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider ${type === t ? 'bg-white text-black' : 'text-zinc-500'}`}>{t.replace('_', ' ')}</button>))}</div>
            <NeoInput label="Name" value={name} onChange={e => setName(e.target.value)} placeholder="Account name" />
            <NeoInput label="Balance / Limit" value={balance} onChange={e => setBalance(e.target.value)} placeholder="Current amount" isAmount />
            {type === 'bank' && (<><NeoInput label="Account No" value={details.acc} onChange={e => setDetails({ ...details, acc: e.target.value })} placeholder="XXXX" numeric maxLength={20} /><NeoInput label="IFSC" value={details.ifsc} onChange={e => setDetails({ ...details, ifsc: e.target.value })} placeholder="CODE" maxLength={11} /></>)}
            {type === 'credit_card' && (<><NeoInput label="Bank Name" value={details.bank} onChange={e => setDetails({ ...details, bank: e.target.value })} placeholder="e.g. SBI" /><NeoInput label="Card No (Last 4)" value={details.card} onChange={e => setDetails({ ...details, card: e.target.value })} placeholder="XXXX" numeric maxLength={16} /></>)}
            {/* Actions Grid: Similar to Lending Detail */}
            <div className="flex gap-3 mt-4">
                <NeoButton onClick={handleSubmit} className="flex-1 py-5" variant="primary">Save account</NeoButton>
                {initialData && (
                    <NeoButton onClick={() => { onDelete(initialData.id); onClose(); }} className="px-5" variant="danger">
                        <Trash2 size={20} />
                    </NeoButton>
                )}
            </div>
        </ModalWrapper>
    );
};

export default WalletModal;
