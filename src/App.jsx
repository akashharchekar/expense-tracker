import React, { useState, useEffect, useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import {
  getFirestore, doc, getDoc, onSnapshot, collection,
  setDoc, addDoc, updateDoc, increment, arrayUnion, deleteDoc
} from 'firebase/firestore';

// --- COMPONENTS ---
import Navbar from './components/Navbar';
import DashboardView from './components/DashboardView';
import LendingView from './components/LendingView';
import WalletView from './components/WalletView';
import ProfileView from './components/ProfileView';
import OnboardingModal from './components/OnboardingModal';
import AddTransactionModal from './components/AddTransactionModal';
import EditTransactionModal from './components/EditTransactionModal';
import ScheduledTransactionsView from './components/ScheduledTransactionsView';
import WalletModal from './components/WalletModal';
import AddLendingModal from './components/AddLendingModal';
import LendingDetailModal from './components/LendingDetailModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import EditProfileSheet from './components/EditProfileSheet';

// --- CONFIGURATION ---
const firebaseConfig = {
  apiKey: "AIzaSyB1uZly-5HdPpCF48f2KLOnGhAIfZp6S9I",
  authDomain: "expense-tracker-5c30d.firebaseapp.com",
  projectId: "expense-tracker-5c30d",
  storageBucket: "expense-tracker-5c30d.firebasestorage.app",
  messagingSenderId: "672341265726",
  appId: "1:672341265726:web:abfc95d6e08117e570b06f",
  measurementId: "G-ZJKV0QJLKV"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = 'expense-tracker-v2';

// --- MAIN APP COMPONENT ---
export default function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [wallets, setWallets] = useState([]);
  const [lendings, setLendings] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [isProfileSaving, setIsProfileSaving] = useState(false);

  const [modals, setModals] = useState({ add: false, edit: false, wallet: false, lending: false, onboarding: false, lendingDetail: false, deleteConfirm: false, editProfile: false });
  const [editingWallet, setEditingWallet] = useState(null);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [selectedLending, setSelectedLending] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deleteType, setDeleteType] = useState(null); // 'lending' or 'wallet'
  const [showScheduledView, setShowScheduledView] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (u) {
        setUser(u);
        try {
          const profileRef = doc(db, 'artifacts', appId, 'users', u.uid);
          const snap = await getDoc(profileRef);
          if (snap.exists() && snap.data().profile) {
            setProfile(snap.data().profile);
            setModals(m => ({ ...m, onboarding: false }));
          } else {
            setModals(m => ({ ...m, onboarding: true }));
          }
          onSnapshot(profileRef, (doc) => {
            if (doc.exists() && doc.data().profile) setProfile(doc.data().profile);
          });
        } catch (e) {
          console.error("Profile Load Error", e);
          setModals(m => ({ ...m, onboarding: true }));
        }
      } else {
        setUser(null);
        setProfile(null);
        setModals(m => ({ ...m, onboarding: true }));
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    const unsubTrans = onSnapshot(collection(db, 'artifacts', appId, 'users', user.uid, 'transactions'), s => {
      setTransactions(s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => b.createdAt - a.createdAt));
    });
    const unsubWallets = onSnapshot(collection(db, 'artifacts', appId, 'users', user.uid, 'wallets'), s => {
      setWallets(s.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    const unsubLendings = onSnapshot(collection(db, 'artifacts', appId, 'users', user.uid, 'lendings'), s => {
      setLendings(s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => b.createdAt - a.createdAt));
    });
    return () => { unsubTrans(); unsubWallets(); unsubLendings(); };
  }, [user]);

  // Process Scheduled Transactions
  useEffect(() => {
    if (!user || transactions.length === 0) return;
    const today = new Date().toISOString().split('T')[0];

    transactions.forEach(async (t) => {
      if (t.status === 'scheduled' && t.date <= today) {
        // It's time to process this transaction
        try {
          await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'transactions', t.id), {
            status: 'completed'
          });
          if (t.walletId) {
            await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'wallets', t.walletId), {
              balance: increment(t.amount)
            });
          }
        } catch (e) {
          console.error("Failed to process scheduled transaction", t.id, e);
        }
      }
    });
  }, [user, transactions]);

  const { total, income, expense } = useMemo(() => {
    // Total Balance from Wallets (Bank + Cash)
    const totalBalance = wallets
      .filter(w => w.type === 'bank' || w.type === 'cash')
      .reduce((sum, w) => sum + (parseFloat(w.balance) || 0), 0);

    // Today's Income and Expense (using YYYY-MM-DD format to match transaction.date)
    const today = new Date().toISOString().split('T')[0];
    const todayTrans = transactions.filter(t => t.date === today && t.status === 'completed');
    const inc = todayTrans.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
    const exp = todayTrans.filter(t => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);

    return { total: totalBalance, income: inc, expense: exp };
  }, [transactions, wallets]);

  const handleSaveProfile = async (data, userOverride = null) => {
    setIsProfileSaving(true);
    try {
      let currentUser = userOverride || user;
      if (!currentUser) {
        // Try to sign in anonymously if not logged in (Guest Access)
        const userCredential = await signInAnonymously(auth);
        currentUser = userCredential.user;
        setUser(currentUser);
      }

      if (!currentUser) throw new Error("Authentication failed");

      const profileData = { ...data, currency: 'INR', uid: currentUser.uid };
      await setDoc(doc(db, 'artifacts', appId, 'users', currentUser.uid), { profile: profileData }, { merge: true });
      setProfile(profileData);
      setModals(m => ({ ...m, onboarding: false }));
    } catch (e) {
      console.error("Save failed", e);
      alert("Save failed: " + e.message);
    } finally {
      setIsProfileSaving(false);
    }
  };

  const handleGuestLogin = async () => {
    setIsProfileSaving(true);
    try {
      const userCredential = await signInAnonymously(auth);
      const currentUser = userCredential.user;
      setUser(currentUser);
      // Create a default guest profile
      const profileData = { name: 'Guest', currency: 'INR', uid: currentUser.uid, isGuest: true };
      await setDoc(doc(db, 'artifacts', appId, 'users', currentUser.uid), { profile: profileData }, { merge: true });
      setProfile(profileData);
      setModals(m => ({ ...m, onboarding: false }));
    } catch (e) {
      console.error("Guest login failed", e);
      alert("Guest login failed: " + e.message);
    } finally {
      setIsProfileSaving(false);
    }
  };

  const handleUpdateSettings = async (data) => {
    if (!user) return;
    await setDoc(doc(db, 'artifacts', appId, 'users', user.uid), { profile: data }, { merge: true });
  };

  const handleAddTransaction = async (data) => {
    if (!user) return;
    const finalAmount = data.type === 'expense' ? -Math.abs(data.amount) : Math.abs(data.amount);
    const today = new Date().toISOString().split('T')[0];
    const isScheduled = data.date > today;
    const status = isScheduled ? 'scheduled' : 'completed';

    await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'transactions'), {
      ...data, amount: finalAmount, status, createdAt: Date.now()
    });

    if (!isScheduled && data.walletId) {
      await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'wallets', data.walletId), {
        balance: increment(finalAmount)
      });
    }
    setModals({ ...modals, add: false });
  };

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setModals({ ...modals, edit: true });
  };

  const handleUpdateTransaction = async (data) => {
    if (!user || !editingTransaction) return;
    const finalAmount = data.type === 'expense' ? -Math.abs(data.amount) : Math.abs(data.amount);
    const today = new Date().toISOString().split('T')[0];
    const isScheduled = data.date > today;
    const status = isScheduled ? 'scheduled' : 'completed';

    const oldAmount = editingTransaction.amount;
    const oldWalletId = editingTransaction.walletId;
    const oldStatus = editingTransaction.status;

    // Update transaction
    await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'transactions', editingTransaction.id), {
      ...data, amount: finalAmount, status
    });

    // Adjust wallet balances if needed
    if (oldStatus === 'completed' && oldWalletId) {
      // Reverse old transaction
      await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'wallets', oldWalletId), {
        balance: increment(-oldAmount)
      });
    }

    if (!isScheduled && data.walletId) {
      // Apply new transaction
      await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'wallets', data.walletId), {
        balance: increment(finalAmount)
      });
    }

    setModals({ ...modals, edit: false });
    setEditingTransaction(null);
  };

  const handleSaveWallet = async (data) => {
    if (!user) return;
    if (editingWallet) {
      await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'wallets', editingWallet.id), data);
    } else {
      await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'wallets'), { ...data, createdAt: Date.now() });
    }
    setModals({ ...modals, wallet: false });
    setEditingWallet(null);
  };

  const handleAddLending = async (data) => {
    if (!user) return;
    await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'lendings'), data);
    if (data.walletId) {
      const adjustment = data.type === 'lent' ? -Math.abs(data.amount) : Math.abs(data.amount);
      await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'wallets', data.walletId), {
        balance: increment(adjustment)
      });
    }
    setModals({ ...modals, lending: false });
  };

  const handleAddRepayment = async (lendingDoc, repayment) => {
    if (!user) return;
    const newAmount = lendingDoc.amount - repayment.amount;
    await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'lendings', lendingDoc.id), {
      amount: newAmount,
      repayments: arrayUnion(repayment)
    });
    setSelectedLending({
      ...lendingDoc,
      amount: newAmount,
      repayments: [...(lendingDoc.repayments || []), repayment]
    });
  };

  const handleUpdateLendingPerson = async (lendingId, details) => {
    if (!user) return;
    await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'lendings', lendingId), {
      person: details.name,
      phone: details.phone
    });
    setSelectedLending(prev => ({ ...prev, person: details.name, phone: details.phone }));
  };

  const handleDelete = async () => {
    if (!user || !itemToDelete || !deleteType) return;
    const collectionName = deleteType === 'lending' ? 'lendings' : 'wallets';
    await deleteDoc(doc(db, 'artifacts', appId, 'users', user.uid, collectionName, itemToDelete));
    setModals(m => ({ ...m, deleteConfirm: false }));
    setItemToDelete(null);
    setDeleteType(null);
  };

  const openDeleteConfirm = (id, type) => {
    setItemToDelete(id);
    setDeleteType(type); // 'lending' or 'wallet'
    setModals(m => ({ ...m, deleteConfirm: true }));
  };

  const handleOpenAdd = () => {
    if (activeTab === 'wallet') {
      setEditingWallet(null);
      setModals({ ...modals, wallet: true });
    }
    else if (activeTab === 'lending') setModals({ ...modals, lending: true });
    else setModals({ ...modals, add: true });
  };

  const handleEditWallet = (wallet) => {
    setEditingWallet(wallet);
    setModals({ ...modals, wallet: true });
  };

  const handleViewLendingDetails = (item) => {
    setSelectedLending(item);
    setModals(m => ({ ...m, lendingDetail: true }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] font-sans flex items-center justify-center">
        <Loader2 className="text-white animate-spin" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] font-sans flex justify-center">
      <div className="w-full max-w-md bg-[#0d0d0d] sm:border-x sm:border-[#222] flex flex-col relative shadow-2xl">
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {activeTab === 'dashboard' && !showScheduledView && (
            <DashboardView
              total={total} income={income} expense={expense}
              transactions={transactions} budgets={[]}
              onDelete={(id) => deleteDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'transactions', id))}
              onEdit={handleEditTransaction}
              onOpenAdd={() => setModals({ ...modals, add: true })}
              onViewScheduled={() => setShowScheduledView(true)}
              currency={profile?.currency || 'INR'}
              profile={profile}
            />
          )}
          {activeTab === 'dashboard' && showScheduledView && (
            <ScheduledTransactionsView
              transactions={transactions}
              onBack={() => setShowScheduledView(false)}
              onEdit={handleEditTransaction}
              onDelete={(id) => deleteDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'transactions', id))}
              currency={profile?.currency || 'INR'}
            />
          )}
          {activeTab === 'lending' && (
            <LendingView
              lendings={lendings}
              onDeleteConfirm={(id) => openDeleteConfirm(id, 'lending')}
              onOpenAdd={() => setModals({ ...modals, lending: true })}
              onViewDetails={handleViewLendingDetails}
              currency={profile?.currency || 'INR'}
            />
          )}
          {activeTab === 'wallet' && (
            <WalletView
              wallets={wallets}
              onDelete={(id) => openDeleteConfirm(id, 'wallet')}
              onEdit={handleEditWallet}
              currency={profile?.currency || 'INR'}
            />
          )}
          {activeTab === 'profile' && (
            <ProfileView
              user={user}
              profile={profile}
              onUpdateSettings={handleUpdateSettings}
              onEditProfile={() => setModals({ ...modals, editProfile: true })}
            />
          )}
        </div>
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} onOpenAdd={handleOpenAdd} />
        
        <OnboardingModal
          isOpen={modals.onboarding}
          onSave={handleSaveProfile}
          onGuestLogin={handleGuestLogin}
          isSubmitting={isProfileSaving}
        />
        
        <AddTransactionModal isOpen={modals.add} onClose={() => setModals({ ...modals, add: false })} onAdd={handleAddTransaction} wallets={wallets} currency={profile?.currency || 'INR'} />
        
        <EditTransactionModal isOpen={modals.edit} onClose={() => { setModals({ ...modals, edit: false }); setEditingTransaction(null); }} onUpdate={handleUpdateTransaction} transaction={editingTransaction} wallets={wallets} currency={profile?.currency || 'INR'} />
        
        <WalletModal
          isOpen={modals.wallet}
          onClose={() => { setModals(m => ({ ...m, wallet: false })); setEditingWallet(null); }}
          onSave={handleSaveWallet}
          initialData={editingWallet}
          onDelete={(id) => openDeleteConfirm(id, 'wallet')}
        />
        
        <AddLendingModal isOpen={modals.lending} onClose={() => setModals({ ...modals, lending: false })} onAdd={handleAddLending} wallets={wallets} />
        
        <LendingDetailModal
          isOpen={modals.lendingDetail}
          onClose={() => setModals(m => ({ ...m, lendingDetail: false }))}
          lending={selectedLending}
          onAddRepayment={handleAddRepayment}
          onUpdatePerson={handleUpdateLendingPerson}
          onDeleteConfirm={(id) => openDeleteConfirm(id, 'lending')}
          currency={profile?.currency || 'INR'}
        />
        
        <DeleteConfirmModal
          isOpen={modals.deleteConfirm}
          onClose={() => setModals(m => ({ ...m, deleteConfirm: false }))}
          onConfirm={handleDelete}
          message={`This will permanently delete this ${deleteType === 'wallet' ? 'asset' : 'debt record'} and its history. Are you sure?`}
        />

        <EditProfileSheet
          isOpen={modals.editProfile}
          onClose={() => setModals(m => ({ ...m, editProfile: false }))}
          profile={profile}
          onSave={handleSaveProfile}
          isSubmitting={isProfileSaving}
        />
      </div>
    </div>
  );
}