import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { ArrowRight, Loader2, Mail, Lock, User, ShieldPlus } from 'lucide-react';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const { signUpEmail } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signUpEmail(email, password, name);
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to create account.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <PageWrapper>
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white border border-brand-border p-12 text-center"
          >
            <Mail size={48} className="mx-auto text-brand-ink mb-8 opacity-20" />
            <h1 className="text-3xl font-display italic tracking-tight text-brand-ink mb-6">Verification Required</h1>
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-muted leading-loose mb-12">
              checkout your email and verify, then log in.
            </p>
            <Link 
              to="/login"
              className="block w-full bg-brand-ink text-white py-5 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-slate-800 transition-all"
            >
              Back To Login
            </Link>
          </motion.div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-display italic tracking-tight text-brand-ink mb-4">Join The Archive</h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-muted">Establish your membership</p>
          </div>

          <div className="bg-white border border-brand-border p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <ShieldPlus size={120} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-4">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted">
                    <User size={14} />
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="FULL NAME"
                    className="w-full bg-slate-50 border border-brand-border pl-12 pr-4 py-4 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-ink transition-colors"
                  />
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted">
                    <Mail size={14} />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="EMAIL ADDRESS"
                    className="w-full bg-slate-50 border border-brand-border pl-12 pr-4 py-4 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-ink transition-colors"
                  />
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted">
                    <Lock size={14} />
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="CHOOSE PASSWORD"
                    className="w-full bg-slate-50 border border-brand-border pl-12 pr-4 py-4 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-ink transition-colors"
                  />
                </div>
              </div>

              {error && (
                <p className="text-red-500 text-[9px] font-black uppercase tracking-wider text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-ink text-white py-5 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-slate-800 transition-all flex items-center justify-center gap-3 group"
              >
                {loading ? <Loader2 className="animate-spin" size={14} /> : "Create Account"}
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="mt-12 text-center border-t border-brand-border pt-8">
              <p className="text-[9px] font-black text-brand-muted uppercase tracking-widest">
                Already a member? <Link to="/login" className="text-brand-ink hover:underline">Log In</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
