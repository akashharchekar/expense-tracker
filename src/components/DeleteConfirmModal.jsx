import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { NeoButton } from './neo/NeoUI';

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, message }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/95 z-[70] flex items-center justify-center p-6 backdrop-blur-sm">
            <div className="bg-[#1a1a1a] border border-[#333] p-8 rounded-[2rem] w-full max-w-sm text-center">
                <div className="w-16 h-16 bg-[#2b1212] rounded-full mx-auto mb-6 flex items-center justify-center border border-[#5c1e1e]"><AlertTriangle size={32} className="text-[#ff4d4d]" /></div>
                <h3 className="text-white font-black text-xl uppercase tracking-wide mb-2">Delete your account?</h3>
                <p className="text-zinc-500 text-sm mb-8 font-medium">This removes all your data permanently. If you’re sure, we’ll proceed.</p>
                <div className="flex gap-4"><NeoButton onClick={onClose} className="flex-1" variant="secondary">Cancel</NeoButton><NeoButton onClick={onConfirm} className="flex-1" variant="danger">Delete account</NeoButton></div>
            </div>
        </div>
    );
};

export default DeleteConfirmModal;
