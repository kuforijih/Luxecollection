import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { ArrowRight, Loader2, Mail, Lock, ShieldCheck } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  
  const { signInEmail, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInEmail(email, password);
      navigate(from, { replace: true });
    } catch (err: any) {
      if (err.code === 'auth/email-not-verified') {
        setNeedsVerification(true);
      } else {
        setError(err?.message || 'Failed to sign in. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    try {
      await signIn();
      navigate(from, { replace: true });
    } catch (err: any) {
      setError('Google sign in failed.');
    }
  };

  if (needsVerification) {
    return (
      <PageWrapper>
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white border border-brand-border p-12 text-center"
          >
            <Mail size={48} className="mx-auto text-brand-ink mb-8 opacity-20" />
            <h1 className="text-3xl font-display italic tracking-tight text-brand-ink mb-6">Account Restricted</h1>
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-muted leading-loose mb-12">
              checkout your email and verify, then log in.
            </p>
            <button 
              onClick={() => setNeedsVerification(false)}
              className="block w-full bg-brand-ink text-white py-5 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-slate-800 transition-all"
            >
              Back To Login
            </button>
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
            <h1 className="text-4xl font-display italic tracking-tight text-brand-ink mb-4">Welcome Back</h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-muted">Authenticate your access</p>
          </div>

          <div className="bg-white border border-brand-border p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <ShieldCheck size={120} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-4">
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
                    placeholder="PASSWORD"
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
                {loading ? <Loader2 className="animate-spin" size={14} /> : "Sign In"}
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="relative flex items-center justify-center py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-brand-border"></div>
                </div>
                <span className="relative px-4 bg-white text-[9px] font-black text-brand-muted uppercase tracking-widest">Or</span>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full bg-white border-2 border-brand-ink text-brand-ink py-4 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-brand-ink hover:text-white transition-all flex items-center justify-center gap-3"
              >
                <img src="https://www.google.com/favicon.ico" alt="Google" className="w-3 h-3 grayscale group-hover:grayscale-0" />
                Sign in with Google
              </button>
            </form>

            <div className="mt-12 space-y-4 text-center border-t border-brand-border pt-8">
              <Link 
                to="/forgot-password" 
                className="block text-[9px] font-black text-brand-muted uppercase tracking-widest hover:text-brand-ink transition-colors"
              >
                Forgot your password?
              </Link>
              <p className="text-[9px] font-black text-brand-muted uppercase tracking-widest">
                Don't have an account? <Link to="/signup" className="text-brand-ink hover:underline">Register</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
