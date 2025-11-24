import React, { useState } from 'react';
import { Globe, ChevronRight } from 'lucide-react';
import { getAuth, signOut } from 'firebase/auth';
import { SectionHeader, NeoButton } from './neo/NeoUI';
import AvatarBadge from './AvatarBadge';
import AvatarSelector from './AvatarSelector';
import Footer from './Footer';
import { CURRENCIES } from '../utils/constants';

const ProfileView = ({ user, profile, onUpdateSettings, onEditProfile }) => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isAvatarSelectorOpen, setIsAvatarSelectorOpen] = useState(false);
    const auth = getAuth();

    const handleAvatarSelect = (avatarId) => {
        onUpdateSettings({ ...profile, avatar: avatarId });
    };

    if (!user) return null;
    return (
        <div className="pb-32 pt-12">
            <SectionHeader title="Your profile" subtitle="Update your details and preferences anytime." />
            <div className="bg-[#121212] border border-[#222] p-8 mb-10 text-center relative">
                {/* Avatar Badge */}
                <div className="flex justify-center mb-6">
                    <AvatarBadge
                        avatarId={profile?.avatar || 'avatar-3'}
                        joinedDate={profile?.createdAt || user?.metadata?.creationTime}
                        size="xlarge"
                        showEdit={true}
                        onEdit={() => setIsAvatarSelectorOpen(true)}
                    />
                </div>
                
                {profile?.name ? (
                    <>
                        <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-2">{profile.name}</h2>
                        <div className="flex justify-center gap-2 mb-8"><span className="bg-[#222] text-zinc-400 px-3 py-1 text-[10px] font-bold uppercase tracking-widest font-mono">{user?.uid.slice(0, 6)}</span>{profile.age && <span className="bg-[#222] text-emerald-500 px-3 py-1 text-[10px] font-bold uppercase tracking-widest font-mono">Age: {profile.age}</span>}</div>
                        <div className="flex justify-center"><NeoButton onClick={onEditProfile} className="py-3 text-xs" variant="secondary">Edit Profile</NeoButton></div>
                    </>
                ) : (
                    <div className="text-center"><p className="text-zinc-500 text-xs mb-4 uppercase tracking-widest">Profile Incomplete</p><NeoButton onClick={onEditProfile} variant="primary">Complete Setup</NeoButton></div>
                )}
            </div>
            <SectionHeader title="System" />
            <div className="space-y-2">
                <div onClick={() => setIsSettingsOpen(!isSettingsOpen)} className="bg-[#0f0f0f] border border-[#222] p-5 flex justify-between items-center cursor-pointer hover:bg-[#161616]">
                    <div className="flex items-center gap-4"><Globe size={18} className="text-zinc-500" /><div><h4 className="font-bold text-white text-sm uppercase tracking-wider">Base Currency</h4><p className="text-[10px] font-bold text-zinc-600 uppercase mt-0.5 font-mono">ACTIVE: {CURRENCIES[profile?.currency || 'INR'].symbol} {CURRENCIES[profile?.currency || 'INR'].name}</p></div></div>
                    <ChevronRight size={16} className={`text-zinc-600 transition-transform ${isSettingsOpen ? 'rotate-90' : ''}`} />
                </div>
                {isSettingsOpen && (
                    <div className="grid grid-cols-2 gap-2 animate-in slide-in-from-top-2">
                        {Object.keys(CURRENCIES).map(code => (
                            <button key={code} onClick={() => onUpdateSettings({ currency: code })} className={`p-4 border text-left transition-all ${profile?.currency === code ? 'bg-white text-black border-white' : 'bg-black text-zinc-500 border-[#222] hover:border-[#444]'}`}>
                                <span className="text-lg font-bold mb-1 block font-mono">{CURRENCIES[code].symbol}</span><span className="text-[10px] font-bold uppercase tracking-widest">{code}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <div className="mt-12">
                <NeoButton onClick={() => signOut(auth)} className="w-full py-5" variant="danger">Log out</NeoButton>
                <p className="text-center text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-4">You can always sign back in later.</p>
            </div>

            {/* Avatar Selector Modal */}
            <AvatarSelector
                isOpen={isAvatarSelectorOpen}
                onClose={() => setIsAvatarSelectorOpen(false)}
                currentAvatar={profile?.avatar || 'avatar-3'}
                onSelect={handleAvatarSelect}
            />

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default ProfileView;
