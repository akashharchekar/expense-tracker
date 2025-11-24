import React, { useState, useEffect } from 'react';
import { Wallet, Loader2 } from 'lucide-react';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { NeoButton, NeoInput } from './neo/NeoUI';

const OnboardingModal = ({ isOpen, onSave, onGuestLogin, isSubmitting }) => {
    const [view, setView] = useState('LOGIN'); // LOGIN, SIGNUP_1, SIGNUP_2
    const [formData, setFormData] = useState({ name: '', dob: '', mobile: '', password: '' });
    const [age, setAge] = useState(null);
    const [authError, setAuthError] = useState('');
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    useEffect(() => {
        if (formData.dob) {
            const b = new Date(formData.dob);
            const t = new Date();
            let a = t.getFullYear() - b.getFullYear();
            const m = t.getMonth() - b.getMonth();
            if (m < 0 || (m === 0 && t.getDate() < b.getDate())) a--;
            setAge(a);
        }
    }, [formData.dob]);

    if (!isOpen) return null;

    const handleLogin = async () => {
        setAuthError('');
        setIsLoggingIn(true);
        try {
            let email = formData.mobile;
            // If it doesn't look like an email, assume it's a legacy phone number login
            if (!email.includes('@')) {
                email = `${formData.mobile}@tracker.app`;
            }
            await signInWithEmailAndPassword(getAuth(), email, formData.password);
        } catch (e) {
            setAuthError(e.message.replace('Firebase: ', ''));
        } finally {
            setIsLoggingIn(false);
        }
    };

    const handleSignup = async () => {
        setAuthError('');
        try {
            // Signup now expects an email address
            const email = formData.mobile; 
            const userCredential = await createUserWithEmailAndPassword(getAuth(), email, formData.password);
            // Auth successful, now save profile with the new user object to avoid race condition
            onSave({ name: formData.name, dob: formData.dob, email: formData.mobile, age }, userCredential.user);
        } catch (e) {
            setAuthError(e.message.replace('Firebase: ', ''));
        }
    };

    // --- LOGIN VIEW ---
    if (view === 'LOGIN') {
        return (
            <div className="fixed inset-0 bg-[#050505] z-[70] flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-sm border-2 border-[#222] p-8 bg-[#0a0a0a] shadow-[10px_10px_0px_0px_#222]">
                    <div className="w-16 h-16 bg-white flex items-center justify-center mb-8 border-2 border-zinc-400"><Wallet size={32} className="text-black" /></div>
                    <h1 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter font-heading">Welcome back</h1>
                    <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-12">Good to see you again. Let’s pick up where you left off.</p>
                    
                    <NeoInput label="Email or Phone" type="text" value={formData.mobile} onChange={e => setFormData({ ...formData, mobile: e.target.value })} placeholder="Your email or phone" />
                    <NeoInput label="Password" type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} placeholder="Your password" />
                    
                    {authError && <div className="bg-rose-900/20 text-rose-500 text-xs font-bold p-3 mb-4 uppercase border-l-2 border-rose-500">{authError}</div>}
                    
                    <NeoButton onClick={handleLogin} disabled={!formData.mobile || !formData.password || isLoggingIn} className="w-full py-5 mb-4" variant="primary">
                        {isLoggingIn ? <Loader2 className="animate-spin mx-auto" /> : 'Let’s go'}
                    </NeoButton>
                    
                    <button onClick={() => { setView('SIGNUP_1'); setAuthError(''); }} className="w-full text-center text-zinc-600 text-xs font-bold uppercase tracking-widest hover:text-white">
                        Create an account
                    </button>
                    
                    <div className="mt-4 pt-4 border-t border-[#222]">
                        <button onClick={onGuestLogin} className="w-full text-center text-zinc-500 text-[10px] font-bold uppercase tracking-widest hover:text-white">
                            {isSubmitting ? <Loader2 className="animate-spin mx-auto w-4 h-4" /> : 'Guest Login'}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // --- SIGNUP STEP 1: IDENTITY ---
    if (view === 'SIGNUP_1') {
        return (
            <div className="fixed inset-0 bg-[#050505] z-[70] flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-sm text-center">
                    <div className="flex gap-2 mb-12 justify-center">
                        <div className="h-1 w-12 bg-white transition-all duration-500" />
                        <div className="h-1 w-2 bg-zinc-800 transition-all duration-500" />
                    </div>
                    
                    <h1 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">Create your account</h1>
                    <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-12">A few details and you’re all set.</p>

                    <div className="text-left space-y-6">
                        <NeoInput label="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="What should we call you?" autoFocus />
                        
                        <div>
                            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 ml-1">Date of Birth</label>
                            <input 
                                type="date" 
                                value={formData.dob} 
                                onChange={e => setFormData({ ...formData, dob: e.target.value })} 
                                className="w-full bg-[#111] border-2 border-[#333] p-4 pr-8 text-white font-mono text-center text-lg focus:border-white focus:outline-none" 
                            />
                        </div>
                        
                        {age !== null && <div className="text-center text-zinc-500 text-sm font-mono font-bold uppercase tracking-widest">Age: <span className="text-white text-xl">{age}</span></div>}
                    </div>

                    <NeoButton onClick={() => setView('SIGNUP_2')} disabled={!formData.name || !formData.dob} className="mt-12 w-full" variant="primary">Next</NeoButton>
                    
                    <button onClick={() => setView('LOGIN')} className="mt-6 text-zinc-600 text-xs font-bold uppercase tracking-widest hover:text-white">
                        Already have an account? Sign in
                    </button>
                </div>
            </div>
        );
    }

    // --- SIGNUP STEP 2: CREDENTIALS ---
    if (view === 'SIGNUP_2') {
        return (
            <div className="fixed inset-0 bg-[#050505] z-[70] flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-sm text-center">
                    <div className="flex gap-2 mb-12 justify-center">
                        <div className="h-1 w-2 bg-zinc-800 transition-all duration-500" />
                        <div className="h-1 w-12 bg-white transition-all duration-500" />
                    </div>

                    <h1 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">Create your account</h1>
                    <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-12">A few details and you’re all set.</p>

                    <div className="text-left space-y-6">
                        <NeoInput label="Email" type="email" value={formData.mobile} onChange={e => setFormData({ ...formData, mobile: e.target.value })} placeholder="Your email address" autoFocus />
                        
                        <div>
                            <NeoInput label="Password" type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} placeholder="Create a password" />
                            <p className="text-[10px] text-zinc-500 font-mono mt-[-10px] ml-1">
                                At least 8 characters — something you’ll remember.
                            </p>
                        </div>
                    </div>

                    {authError && <div className="bg-rose-900/20 text-rose-500 text-xs font-bold p-3 mt-4 uppercase border-l-2 border-rose-500">{authError}</div>}

                    <NeoButton onClick={handleSignup} disabled={!formData.mobile || !formData.password || isSubmitting} className="mt-12 w-full" variant="primary">
                        {isSubmitting ? <Loader2 className="animate-spin mx-auto" /> : 'Create my account'}
                    </NeoButton>

                    <button onClick={() => setView('SIGNUP_1')} className="mt-6 text-zinc-600 text-xs font-bold uppercase tracking-widest hover:text-white">
                        Back
                    </button>
                </div>
            </div>
        );
    }
};

export default OnboardingModal;
