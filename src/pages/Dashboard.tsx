import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import PageWrapper from '../components/PageWrapper';
import { User, Settings, Package, Heart, Sparkles, LogOut, ShieldCheck, TrendingUp, Clock, CreditCard, Save, Loader2, CheckCircle, AlertCircle, Camera } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

export default function Dashboard() {
  const { user, logOut, updateUserData, updateProfilePicture } = useAuth();
  const { wishlist } = useWishlist();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [updateStatus, setUpdateStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    setUpdateStatus('idle');
    setErrorMessage('');
    
    try {
      await updateUserData({ displayName, email });
      setUpdateStatus('success');
      setTimeout(() => setUpdateStatus('idle'), 3000);
    } catch (error: any) {
      setUpdateStatus('error');
      setErrorMessage(error?.message || 'Failed to update profile.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingPhoto(true);
    setUpdateStatus('idle');
    setErrorMessage('');
    try {
      await updateProfilePicture(file);
      setUpdateStatus('success');
      setTimeout(() => setUpdateStatus('idle'), 3000);
    } catch (error: any) {
      setUpdateStatus('error');
      setErrorMessage(error?.message || 'Failed to upload photo.');
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  const creationDate = user?.metadata.creationTime 
    ? new Date(user.metadata.creationTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : 'Archive Pending';

  const creationYear = user?.metadata.creationTime
    ? new Date(user.metadata.creationTime).getFullYear()
    : 2026;

  const stats = [
    { label: 'Wishlist Items', value: wishlist.length, icon: Heart },
    { label: 'AI Designs', value: 0, icon: Sparkles },
    { label: 'Total Orders', value: 0, icon: Package },
    { label: 'Avg. Order Value', value: '$0.00', icon: TrendingUp },
    { label: 'Active Sessions', value: 1, icon: CreditCard },
    { label: 'Archive Date', value: creationDate, icon: Clock, isSmall: true },
  ];

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <header className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="px-3 py-1 bg-brand-ink text-white text-[8px] font-black uppercase tracking-widest">
                  Member Since {creationYear}
                </div>
                {user?.emailVerified && (
                  <div className="flex items-center gap-1 text-emerald-600">
                    <ShieldCheck size={12} />
                    <span className="text-[8px] font-black uppercase tracking-widest">Verified Account</span>
                  </div>
                )}
              </div>
              <h1 className="text-5xl font-display italic tracking-tight text-brand-ink mb-2">
                Greetings, {user?.displayName || 'Member'}
              </h1>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted">
                Your boutique experience dashboard
              </p>
            </div>
            <button 
              onClick={logOut}
              className="flex items-center gap-3 px-8 py-4 border-2 border-brand-ink text-brand-ink text-[10px] font-black uppercase tracking-widest hover:bg-brand-ink hover:text-white transition-all group"
            >
              Sign Out <LogOut size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-brand-border p-6 relative overflow-hidden group hover:border-brand-ink transition-colors flex flex-col justify-between"
            >
              <stat.icon className="absolute -top-2 -right-2 text-brand-border opacity-5 group-hover:opacity-10 transition-opacity" size={60} />
              <div className="relative z-10">
                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-brand-muted mb-2">{stat.label}</p>
                <p className={`font-display italic tracking-tight text-brand-ink ${stat.isSmall ? 'text-lg' : 'text-3xl'}`}>
                  {stat.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <section className="space-y-8">
            <div className="flex items-center justify-between border-b border-brand-border pb-4">
              <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-ink">Profile Management</h2>
              <User size={14} className="text-brand-muted" />
            </div>

            <div className="bg-white border border-brand-border p-8 mb-4 flex flex-col md:flex-row items-center gap-8">
              <div className="relative group">
                <div className="w-24 h-24 bg-slate-100 border border-brand-border overflow-hidden ring-4 ring-white shadow-sm">
                  {user?.photoURL ? (
                    <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand-muted">
                      <User size={40} />
                    </div>
                  )}
                </div>
                <label className={`absolute inset-0 bg-brand-ink/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer ${isUploadingPhoto ? 'opacity-100' : ''}`}>
                  <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} disabled={isUploadingPhoto} />
                  {isUploadingPhoto ? <Loader2 className="animate-spin text-white" size={20} /> : <Camera className="text-white" size={20} />}
                </label>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-brand-ink mb-1">Archive Identity</h3>
                <p className="text-[8px] text-brand-muted uppercase tracking-widest max-w-[200px] leading-relaxed">Update your visual representation in the collective archive.</p>
              </div>
            </div>
            
            <form onSubmit={handleUpdateProfile} className="bg-white border border-brand-border p-8 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-widest text-brand-muted mb-2">Display Name</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full bg-slate-50 border border-brand-border px-4 py-3 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-ink transition-colors"
                    placeholder="YOUR NAME"
                  />
                </div>
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-widest text-brand-muted mb-2">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-brand-border px-4 py-3 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-ink transition-colors"
                    placeholder="EMAIL@EXAMPLE.COM"
                  />
                </div>
              </div>

              {updateStatus === 'success' && (
                <div className="flex items-center gap-2 text-emerald-600 text-[9px] font-black uppercase tracking-widest bg-emerald-50 p-3">
                  <CheckCircle size={14} /> Profile updated successfully
                </div>
              )}

              {updateStatus === 'error' && (
                <div className="flex items-center gap-2 text-red-600 text-[9px] font-black uppercase tracking-widest bg-red-50 p-3">
                  <AlertCircle size={14} /> {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isUpdating}
                className="w-full bg-brand-ink text-white py-4 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-slate-800 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isUpdating ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <>
                    <Save size={14} /> Update Profile
                  </>
                )}
              </button>
              
              <p className="text-[8px] text-brand-muted uppercase tracking-[0.1em] text-center leading-relaxed italic">
                Note: Updating your email may require you to sign in again for security purposes.
              </p>
            </form>

            <div className="flex items-center justify-between border-b border-brand-border pb-4 pt-8">
              <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-ink">Recent Activity</h2>
              <Settings size={14} className="text-brand-muted cursor-pointer hover:text-brand-ink transition-colors" />
            </div>
            <div className="space-y-6">
              {[1, 2].map((_, i) => (
                <div key={i} className="flex gap-6 items-center p-6 bg-slate-50 border border-brand-border group hover:bg-white transition-colors cursor-pointer">
                  <div className="w-12 h-12 bg-brand-border flex items-center justify-center">
                    <Package size={20} className="text-brand-muted" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-brand-ink mb-1">System Notification</p>
                    <p className="text-[10px] text-brand-muted uppercase tracking-widest opacity-60">Your profile has been synchronized with the cloud archive.</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-brand-ink text-white p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Sparkles size={200} />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-display italic tracking-tight mb-6">Signature Concierge</h2>
                <p className="text-xs leading-relaxed opacity-70 tracking-wide font-medium mb-8 max-w-md">
                  As a boutique member, you have priority access to our upcoming AI Couture engine. 
                  Synchronize your designs across our global atelier network with a single touch.
                </p>
              </div>
              <button className="w-fit px-8 py-4 bg-white text-brand-ink text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">
                Explore The Atelier
              </button>
            </div>
          </section>
        </div>
      </div>
    </PageWrapper>
  );
}
