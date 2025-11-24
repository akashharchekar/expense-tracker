import React, { useState, useEffect } from 'react';
import { Loader2, X } from 'lucide-react';
import { NeoButton, NeoInput } from './neo/NeoUI';

const EditProfileSheet = ({ isOpen, onClose, profile, onSave, isSubmitting }) => {
    const [formData, setFormData] = useState({ name: '', dob: '', mobile: '' });
    const [age, setAge] = useState(null);

    useEffect(() => {
        if (profile) {
            setFormData({
                name: profile.name || '',
                dob: profile.dob || '',
                mobile: profile.mobile || '' // Read-only usually, but good to show
            });
        }
    }, [profile, isOpen]);

    useEffect(() => {
        if (formData.dob) {
            const b = new Date(formData.dob);
            const t = new Date();
            let a = t.getFullYear() - b.getFullYear();
            const m = t.getMonth() - b.getMonth();
            if (m < 0 || (m === 0 && t.getDate() < b.getDate())) a--;
            setAge(a);
        } else {
            setAge(null);
        }
    }, [formData.dob]);

    const handleSave = () => {
        onSave({ ...formData, age });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[80] flex items-end justify-center pointer-events-none">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/80 backdrop-blur-sm pointer-events-auto transition-opacity duration-300"
                onClick={onClose}
            />
            
            {/* Sheet */}
            <div className="w-full max-w-md bg-[#0f0f0f] border-t border-x border-[#222] rounded-t-[2rem] p-6 pointer-events-auto transform transition-transform duration-300 animate-in slide-in-from-bottom-full shadow-2xl">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-white font-black uppercase tracking-widest text-lg">Edit Profile</h2>
                    <button onClick={onClose} className="p-2 bg-[#222] hover:bg-white hover:text-black transition-colors rounded-full">
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-6">
                    <NeoInput 
                        label="Full Name" 
                        value={formData.name} 
                        onChange={e => setFormData({ ...formData, name: e.target.value })} 
                        placeholder="YOUR NAME" 
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 ml-1">Date of Birth</label>
                            <input 
                                type="date" 
                                value={formData.dob} 
                                onChange={e => setFormData({ ...formData, dob: e.target.value })} 
                                className="w-full bg-[#0a0a0a] border-2 border-[#222] p-4 pr-8 text-white font-bold font-mono focus:border-white focus:outline-none transition-colors h-[60px]"
                            />
                        </div>
                        <div className="flex items-center justify-center border-2 border-[#222] bg-[#111] h-[60px] mt-[22px]">
                            <div className="text-center">
                                <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Age</div>
                                <div className="text-2xl font-black text-white font-mono leading-none">{age !== null ? age : '--'}</div>
                            </div>
                        </div>
                    </div>

                    <div className="opacity-50 pointer-events-none">
                        <NeoInput 
                            label="Mobile Number (Linked)" 
                            value={formData.mobile} 
                            onChange={() => {}} 
                            placeholder="9876543210" 
                        />
                    </div>

                    <NeoButton 
                        onClick={handleSave} 
                        disabled={!formData.name || !formData.dob || isSubmitting} 
                        className="w-full py-4 mt-4" 
                        variant="primary"
                    >
                        {isSubmitting ? <Loader2 className="animate-spin mx-auto" /> : 'Save Changes'}
                    </NeoButton>
                </div>
            </div>
        </div>
    );
};

export default EditProfileSheet;
