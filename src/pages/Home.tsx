import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';

export default function Home() {
  const featured = [
    {
      id: 1,
      title: "The Silk Essential",
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=2010&auto=format&fit=crop",
      price: "$124.00",
      category: "New Arrival",
      desc: "Italian mulberry silk with a liquid drape."
    },
    {
      id: 2,
      title: "Structured Wool Coat",
      image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=1974&auto=format&fit=crop",
      price: "$340.00",
      category: "Outerwear",
      desc: "Tailored silhouette in pure virgin wool."
    },
    {
      id: 3,
      title: "Minimalist Lounge Set",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop",
      price: "$180.00",
      category: "Lounge",
      desc: "Organic cotton blend for elevated comfort."
    }
  ];

  const lookbook = [
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop"
  ];

  return (
    <PageWrapper>
    <div className="pt-20 bg-white selection:bg-brand-ink selection:text-white">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row h-[110vh] md:h-screen overflow-hidden">
        <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center gap-12 bg-white relative">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.4, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-brand-ink line-draw"></div>
              <span className="text-[9px] font-black uppercase tracking-[0.5em] text-brand-muted">The 2024 Collection</span>
            </div>
            
            <h1 className="text-6xl md:text-[10rem] font-display italic leading-[0.8] text-brand-ink mb-12 tracking-tight flex flex-col group/hero">
              Quiet <br />
              <span className="pl-12 md:pl-32 not-italic font-sans font-extrabold uppercase text-4xl md:text-7xl tracking-[0.2em] text-outline opacity-20 group-hover/hero:opacity-100 transition-opacity duration-1000">Luxury</span>
            </h1>
            
            <p className="text-lg md:text-xl text-brand-muted max-w-sm leading-relaxed mb-16 font-light">
              Meticulously engineered garments that transcend seasonality, defining the intersection of architectural form and textile excellence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8">
              <Link to="/shop" className="group relative pr-12 py-6 text-brand-ink font-black uppercase tracking-[0.4em] text-[10px] flex items-center gap-4">
                <span className="relative z-10 transition-all group-hover:translate-x-2">Step into the Archive</span>
                <div className="absolute left-0 bottom-4 w-full h-[1px] bg-brand-border group-hover:bg-brand-ink transition-colors"></div>
                <ArrowRight className="transition-transform group-hover:translate-x-4" size={14} />
              </Link>
            </div>
          </motion.div>
          
          <div className="absolute bottom-12 left-24 hidden md:block">
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="flex flex-col items-center gap-4"
            >
              <span className="text-[8px] font-black uppercase tracking-[0.3em] vertical-text text-brand-muted">Scroll</span>
              <div className="w-[1px] h-12 bg-brand-border"></div>
            </motion.div>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: [0.23, 1, 0.32, 1] }}
          className="w-full md:w-1/2 bg-neutral-100 relative overflow-hidden h-[60vh] md:h-full"
        >
          <div className="absolute inset-0 scale-105 hover:scale-110 transition-transform duration-[3s] ease-out">
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2670&auto=format&fit=crop" 
              alt="Editorial Fashion"
              className="w-full h-full object-cover contrast-[1.1] saturate-[0.8]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-ink/40 to-transparent p-12 flex flex-col justify-end">
            <div className="max-w-md">
              <h3 className="text-white font-display italic text-3xl mb-4 leading-tight opacity-90">"Crafting a visual lexicon for the refined observer."</h3>
              <div className="flex items-center gap-3">
                <div className="w-8 h-[1px] bg-white opacity-40"></div>
                <span className="text-[9px] font-black text-white uppercase tracking-[0.3em] opacity-60">Editorial series 01</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Compliance & Info Bar */}
      <section className="bento-grid">
        <div className="bento-item group hover:bg-slate-50 transition-colors cursor-default">
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-brand-muted uppercase tracking-[0.25em]">Curation</h3>
            <ul className="text-xs text-brand-ink space-y-3 font-semibold">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-ink/20 group-hover:bg-brand-ink transition-colors"></span>
                Premium Quality Fabrics
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-ink/20 group-hover:bg-brand-ink transition-colors"></span>
                Artisanal Finishing
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-ink/20 group-hover:bg-brand-ink transition-colors"></span>
                Ethical Sourcing
              </li>
            </ul>
          </div>
          <span className="text-[10px] font-black text-brand-muted uppercase tracking-widest mt-12 opacity-40 hover:opacity-100 transition-opacity">01 / Service</span>
        </div>
        
        <div className="bento-item group hover:bg-slate-50 transition-colors cursor-default">
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-brand-muted uppercase tracking-[0.25em]">Identity</h3>
            <p className="text-xs text-brand-ink leading-relaxed font-semibold">
              Operating as Luxe Collections LLC, we bridge the gap between luxury aesthetics and daily functionality.
            </p>
          </div>
          <span className="text-[10px] font-black text-brand-muted uppercase tracking-widest mt-12 opacity-40 hover:opacity-100 transition-opacity">02 / Mission</span>
        </div>

        <div className="bento-item bg-brand-ink text-white relative overflow-hidden group">
          <div className="space-y-4 relative z-10 transition-transform group-hover:-translate-y-2">
            <h3 className="text-[10px] font-black text-brand-muted uppercase tracking-[0.25em]">Cloud Storage</h3>
            <p className="text-sm font-display italic leading-relaxed opacity-90">
              Synchronize your curated wishlist and AI designs across all devices with our secure Firebase infrastructure.
            </p>
          </div>
          <div className="flex items-center gap-2 mt-12 relative z-10">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
            <span className="text-[10px] font-black text-brand-muted uppercase tracking-widest">End-to-End Encryption</span>
          </div>
        </div>

        <div className="bento-item group hover:bg-slate-50 transition-colors cursor-default">
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-brand-muted uppercase tracking-[0.25em]">Protocol</h3>
            <p className="text-xs text-brand-ink font-bold hover:text-brand-muted transition-colors">support@luxecollections.com</p>
            <Link to="/privacy" className="text-[10px] font-black text-brand-ink border-b-2 border-brand-ink inline-block mt-2 pb-1 hover:border-transparent transition-all">
              Privacy & T&C
            </Link>
          </div>
          <span className="text-[10px] font-black text-brand-muted uppercase tracking-widest mt-12 opacity-40 hover:opacity-100 transition-opacity">03 / Compliance</span>
        </div>
      </section>

      {/* Featured Collection Grid */}
      <section className="py-40 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-4">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter leading-none mb-4">Core Essentials</h2>
            <p className="text-brand-muted uppercase tracking-[0.3em] text-[10px] font-black">Meticulously crafted for longevity</p>
          </div>
          <Link to="/shop" className="group flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-brand-muted hover:text-brand-ink transition-all">
            Full Archive <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {featured.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group"
            >
              <div className="aspect-[3/4] overflow-hidden mb-8 relative bg-slate-100">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <button className="absolute bottom-6 left-6 right-6 py-4 bg-white/90 backdrop-blur-md text-brand-ink text-[10px] font-black uppercase tracking-widest opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  Quick Shop
                </button>
              </div>
              <div className="flex justify-between items-start mb-2">
                <p className="text-[9px] text-brand-muted uppercase tracking-[0.3em] font-black">{item.category}</p>
                <p className="text-xs font-bold text-brand-ink">{item.price}</p>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-brand-ink hover:text-brand-accent transition-colors line-clamp-1">{item.title}</h3>
              <p className="text-xs text-brand-muted mt-2 font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lookbook Section (New) */}
      <section className="bg-brand-ink text-white py-40 overflow-hidden text-reveal relative group/lookbook">
        <div className="px-6 mb-24 max-w-7xl mx-auto text-center">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-muted mb-6 block">Visual Narrative</span>
          <h2 className="text-4xl md:text-6xl font-display italic tracking-tight">The 2024 Lookbook</h2>
        </div>
        
        <div className="flex gap-8 px-6 animate-scroll whitespace-nowrap overflow-visible">
          {[...lookbook, ...lookbook].map((img, i) => (
            <div key={i} className="inline-block w-80 md:w-[450px] aspect-[16/10] grayscale hover:grayscale-0 transition-all duration-700 relative group/item cursor-pointer">
              <img src={img} className="w-full h-full object-cover border border-white/10" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-brand-ink/20 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] border border-white/40 px-4 py-2 backdrop-blur-sm">View Series</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
    </PageWrapper>
  );
}
