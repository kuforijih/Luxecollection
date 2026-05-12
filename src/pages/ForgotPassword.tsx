import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { ArrowLeft, Loader2, Mail, Key } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { resetPassword } = useAuth();

  const validateEmail = (e: string) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(e);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email);
      setMessage('Password reset instructions sent to your email.');
    } catch (err: any) {
      if (err.code === 'auth/user-not-found') {
        setError('No account found with this email address.');
      } else if (err.code === 'auth/invalid-email') {
        setError('The email address is invalid.');
      } else {
        setError(err?.message || 'Failed to send reset email. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-display italic tracking-tight text-brand-ink mb-4">Reset Password</h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-muted">Recover your account access</p>
          </div>

          <div className="bg-white border border-brand-border p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Key size={120} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <p className="text-brand-muted text-[10px] font-medium uppercase tracking-[0.1em] text-center leading-relaxed">
                Enter your email address and we'll send you instructions to reset your password.
              </p>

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

              {error && (
                <p className="text-red-500 text-[9px] font-black uppercase tracking-wider text-center">{error}</p>
              )}

              {message && (
                <div className="bg-emerald-50 border border-emerald-100 p-4 text-emerald-700 text-[9px] font-black uppercase tracking-wider text-center">
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-ink text-white py-5 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-slate-800 transition-all flex items-center justify-center gap-3 group"
              >
                {loading ? <Loader2 className="animate-spin" size={14} /> : "Send Reset Email"}
              </button>
            </form>

            <div className="mt-12 text-center border-t border-brand-border pt-8">
              <Link 
                to="/login" 
                className="inline-flex items-center gap-2 text-[9px] font-black text-brand-muted uppercase tracking-widest hover:text-brand-ink transition-colors"
              >
                <ArrowLeft size={12} /> Back to Login
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
