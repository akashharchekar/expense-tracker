import React from 'react';
import { LayoutDashboard, ArrowRightLeft, Wallet, User } from 'lucide-react';
import { CredMainButton } from './neo/NeoUI';

const Navbar = ({ activeTab, setActiveTab, onOpenAdd }) => {
    const NavButton = ({ tab, icon: Icon, label }) => (
        <button onClick={() => setActiveTab(tab)} aria-label={label} className={`h-full w-full flex flex-col items-center justify-center transition-all duration-300 relative group ${activeTab === tab ? 'text-white' : 'text-zinc-600 hover:text-zinc-400'}`}>
            <Icon size={24} strokeWidth={activeTab === tab ? 2.5 : 1.5} />
            {activeTab === tab && <div className="absolute bottom-4 w-1 h-1 bg-indigo-500 shadow-[0_0_8px_#6366f1]"></div>}
        </button>
    );

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none pb-6 pt-20 bg-gradient-to-t from-black via-black/90 to-transparent">
            <div className="pointer-events-auto bg-[#0d0d0d] border border-[#222] shadow-[0_10px_40px_-10px_#000] w-full max-w-sm h-[70px] grid grid-cols-5 items-center relative mx-6">
                <div className="absolute -top-[1px] -left-[1px] w-1.5 h-1.5 bg-white"></div>
                <div className="absolute -top-[1px] -right-[1px] w-1.5 h-1.5 bg-white"></div>
                <div className="absolute -bottom-[1px] -left-[1px] w-1.5 h-1.5 bg-white"></div>
                <div className="absolute -bottom-[1px] -right-[1px] w-1.5 h-1.5 bg-white"></div>

                <NavButton tab="dashboard" icon={LayoutDashboard} label="Dashboard" />
                <NavButton tab="lending" icon={ArrowRightLeft} label="Lendings" />

                <div className="relative h-full flex items-center justify-center -top-8">
                    <CredMainButton onClick={onOpenAdd} aria-label="Add transaction" />
                </div>

                <NavButton tab="wallet" icon={Wallet} label="Wallet" />
                <NavButton tab="profile" icon={User} label="Profile" />
            </div>
        </div>
    );
};

export default Navbar;
