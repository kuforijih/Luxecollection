import { Link } from 'react-router-dom';
import { useState, FormEvent } from 'react';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const { history } = useRecentlyViewed();

  const validateEmail = (e: string) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(e);
  };
  const validatePhone = (p: string) => /^\+?[\d\s\-()]{10,}$/.test(p);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setStatus('error');
      setError('Email is required.');
      return;
    }

    if (!validateEmail(email)) {
      setStatus('error');
      setError('Please provide a valid email format.');
      return;
    }
    
    if (phone && !validatePhone(phone)) {
      setStatus('error');
      setError('Please enter a valid phone number.');
      return;
    }

    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setPhone('');
    }, 1500);
  };
  
  return (
    <footer className="bg-white border-t border-brand-border pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {history.length > 0 && (
          <div className="mb-24">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-muted">Recently Explored</h3>
              <div className="h-[1px] flex-grow mx-8 bg-brand-border opacity-50"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
              {history.map((product) => (
                <Link 
                  to="/shop" 
                  key={product.id}
                  className="group block"
                >
                  <div className="aspect-[3/4] overflow-hidden mb-4 bg-slate-50 relative">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                      <div className="bg-white/90 backdrop-blur-md py-2 px-3 flex items-center justify-between">
                        <span className="text-[8px] font-black uppercase tracking-widest text-brand-ink">Revisit</span>
                        <ArrowRight size={10} className="text-brand-ink" />
                      </div>
                    </div>
                  </div>
                  <h4 className="text-[9px] font-black uppercase tracking-[0.1em] text-brand-ink line-clamp-1 mb-1">{product.title}</h4>
                  <p className="text-[8px] font-bold text-brand-muted uppercase tracking-widest">{product.price}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-5 gap-16 mb-24">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-8 text-brand-ink">
            <div className="w-8 h-8 bg-brand-ink flex items-center justify-center">
              <span className="text-white font-display italic text-xl">L</span>
            </div>
            <span className="font-semibold text-lg tracking-tight uppercase">Luxe Collections</span>
          </div>
          <p className="text-brand-muted max-w-sm leading-relaxed mb-10 text-sm font-medium">
            Redefining modern elegance through mindful design and premium craftsmanship. Operated by Luxe Collections LLC.
          </p>
          
          <div className="space-y-6 max-w-xs">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-black text-brand-ink">Newsletter</h3>
            {status === 'success' ? (
              <div className="bg-emerald-50 border border-emerald-100 p-6">
                <p className="text-emerald-700 text-xs font-bold uppercase tracking-widest leading-relaxed">
                  Welcome to the collection. You've been successfully subscribed.
                </p>
              </div>
            ) : (
              <form className="space-y-3" onSubmit={handleSubmit}>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Email Address"
                  className={`w-full bg-slate-50 border ${status === 'error' && !validateEmail(email) ? 'border-red-200' : 'border-brand-border'} px-4 py-3 text-xs focus:outline-none focus:border-brand-ink transition-colors font-medium`}
                  required
                />
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number (A2P Updates)"
                  className="w-full bg-slate-50 border border-brand-border px-4 py-3 text-xs focus:outline-none focus:border-brand-ink transition-colors font-medium"
                />
                {status === 'error' && (
                  <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{error}</p>
                )}
                <button 
                  disabled={status === 'loading'}
                  className="w-full py-4 bg-brand-ink text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all disabled:opacity-50"
                >
                  {status === 'loading' ? 'Processing...' : 'Subscribe'}
                </button>
                <p className="text-[9px] text-brand-muted leading-relaxed uppercase tracking-tighter font-bold">
                  By subscribing, you agree to receive marketing SMS and emails from Luxe Collections at the number/email provided.
                </p>
              </form>
            )}
          </div>
        </div>

        <div className="md:col-span-1">
          <h3 className="text-[10px] uppercase tracking-[0.3em] mb-8 text-brand-ink font-black">Navigation</h3>
          <ul className="space-y-4">
            <li><Link to="/" className="text-brand-muted hover:text-brand-ink transition-colors text-xs font-bold uppercase tracking-widest">Home</Link></li>
            <li><Link to="/shop" className="text-brand-muted hover:text-brand-ink transition-colors text-xs font-bold uppercase tracking-widest">Shop</Link></li>
            <li><Link to="/about" className="text-brand-muted hover:text-brand-ink transition-colors text-xs font-bold uppercase tracking-widest">About</Link></li>
            <li><Link to="/contact" className="text-brand-muted hover:text-brand-ink transition-colors text-xs font-bold uppercase tracking-widest">Contact</Link></li>
          </ul>
        </div>

        <div className="md:col-span-1">
          <h3 className="text-[10px] uppercase tracking-[0.3em] mb-8 text-brand-ink font-black">Legal</h3>
          <ul className="space-y-4">
            <li><Link to="/privacy" className="text-brand-ink border-b-2 border-brand-ink transition-colors text-xs font-black uppercase tracking-widest pb-1">Privacy Policy</Link></li>
            <li><a href="#" className="text-brand-muted hover:text-brand-ink transition-colors text-xs font-bold uppercase tracking-widest">Terms of Service</a></li>
            <li><a href="#" className="text-brand-muted hover:text-brand-ink transition-colors text-xs font-bold uppercase tracking-widest">SMS Disclosure</a></li>
          </ul>
        </div>

        <div className="md:col-span-1">
          <h3 className="text-[10px] uppercase tracking-[0.3em] mb-8 text-brand-ink font-black">Compliance</h3>
          <p className="text-xs text-brand-muted leading-relaxed font-semibold">
            Order updates and secure OTP login are delivered via A2P messaging. 
            Review our <Link to="/privacy" className="underline decoration-brand-ink/20 hover:decoration-brand-ink">Data Protocol</Link> for details.
          </p>
        </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-brand-border flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[9px] text-brand-muted uppercase tracking-[0.3em] font-black">
        <div>© {currentYear} Luxe Collections LLC</div>
        <div className="flex space-x-8">
          <a href="#" className="hover:text-brand-ink transition-all">Instagram</a>
          <a href="#" className="hover:text-brand-ink transition-all">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
