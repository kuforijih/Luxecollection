import { motion, AnimatePresence } from 'motion/react';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import PageWrapper from '../components/PageWrapper';
import { ShoppingBag, X, Heart, ArrowRight, CloudOff } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { user, signIn } = useAuth();

  return (
    <PageWrapper>
      <div className="pt-40 pb-32 bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <header className="mb-20 text-center">
            <h1 className="text-[10px] font-black uppercase tracking-[0.6em] text-brand-muted mb-6">Your Curated Collection</h1>
            <h2 className="text-5xl md:text-7xl font-display italic tracking-tight text-brand-ink">The Boutique Archive</h2>
          </header>

          {wishlist.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-24 border border-dashed border-brand-border flex flex-col items-center"
            >
              <Heart className="text-brand-border mb-6" size={48} />
              <p className="text-brand-muted text-sm uppercase tracking-widest font-bold mb-8">Your local archive is empty.</p>
              
              {!user && (
                <div className="mb-12 p-8 bg-slate-50 border border-brand-border max-w-sm">
                  <div className="flex items-center gap-3 mb-4 justify-center text-brand-ink">
                    <CloudOff size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Guest Mode</span>
                  </div>
                  <p className="text-[10px] text-brand-muted uppercase tracking-widest leading-relaxed mb-6">
                    Sign in to sync your selections across devices and preserve your AI designs in the boutique cloud.
                  </p>
                  <button 
                    onClick={signIn}
                    className="w-full py-4 border-2 border-brand-ink text-brand-ink text-[10px] font-black uppercase tracking-widest hover:bg-brand-ink hover:text-white transition-all"
                  >
                    Authenticate
                  </button>
                </div>
              )}

              <Link 
                to="/shop" 
                className="inline-flex items-center gap-3 px-8 py-4 bg-brand-ink text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-slate-800 transition-all font-display italic"
              >
                Explore the Archive <ArrowRight size={14} />
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              <AnimatePresence>
                {wishlist.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    className="group"
                  >
                    <div className="aspect-[3/4] overflow-hidden mb-8 relative bg-slate-100">
                      <img 
                        src={product.image} 
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                      <button 
                        onClick={() => removeFromWishlist(product.id)}
                        className="absolute top-4 right-4 w-10 h-10 bg-white flex items-center justify-center hover:bg-brand-ink hover:text-white transition-all shadow-lg"
                      >
                        <X size={16} />
                      </button>
                      <div className="absolute bottom-6 left-6 right-6 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <button className="flex-grow py-4 bg-brand-ink text-white text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl flex items-center justify-center gap-2">
                          <ShoppingBag size={14} />
                          Purchase
                        </button>
                        <Link 
                          to="/shop" 
                          className="w-14 h-14 bg-white/95 backdrop-blur-md border border-brand-border flex items-center justify-center text-brand-ink hover:bg-white"
                        >
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>

                    <div className="flex justify-between items-baseline mb-3">
                      <p className="text-[9px] text-brand-muted uppercase tracking-[0.3em] font-black">{product.category}</p>
                      <p className="text-xs font-bold text-brand-ink">{product.price}</p>
                    </div>
                    
                    <h3 className="text-lg font-semibold tracking-tight text-brand-ink mb-1 hover:text-brand-accent transition-colors">
                      {product.title}
                    </h3>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {wishlist.length > 0 && (
            <div className="mt-32 pt-16 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-muted mb-2">Collection Summary</p>
                <p className="text-sm font-medium text-brand-ink">{wishlist.length} {wishlist.length === 1 ? 'Piece' : 'Pieces'} carefully selected</p>
              </div>
              <button className="px-12 py-5 bg-brand-ink text-white text-[10px] font-black uppercase tracking-[0.4em] hover:bg-slate-800 transition-all shadow-2xl">
                Inquire About All
              </button>
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
