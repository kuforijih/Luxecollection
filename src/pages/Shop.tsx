import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect, MouseEvent as ReactMouseEvent } from 'react';
import { ShoppingBag, ChevronRight, Sparkles, Loader2, X, Maximize2, Plus, Minus, Heart } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import PageWrapper from '../components/PageWrapper';
import { useWishlist } from '../context/WishlistContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { useAuth } from '../context/AuthContext';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const INITIAL_PRODUCTS = [
  {
    id: 1,
    title: "The Silk Essential",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=2010&auto=format&fit=crop",
    price: "$124.00",
    category: "New Arrival",
    desc: "Italian mulberry silk with a liquid drape.",
    material: "Silk",
    color: "Ivory",
    sizes: ["S", "M", "L"]
  },
  {
    id: 2,
    title: "Structured Wool Coat",
    image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=1974&auto=format&fit=crop",
    price: "$340.00",
    category: "Outerwear",
    desc: "Tailored silhouette in pure virgin wool.",
    material: "Wool",
    color: "Charcoal",
    sizes: ["M", "L", "XL"]
  },
  {
    id: 3,
    title: "Minimalist Lounge Set",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop",
    price: "$180.00",
    category: "Lounge",
    desc: "Organic cotton blend for elevated comfort.",
    material: "Cotton",
    color: "Sand",
    sizes: ["S", "M", "L"]
  },
  {
    id: 4,
    title: "Cashmere Turtleneck",
    image: "https://images.unsplash.com/photo-1576878237937-233bbd447a16?q=80&w=1974&auto=format&fit=crop",
    price: "$210.00",
    category: "Knitwear",
    desc: "Ethically sourced Grade-A Mongolian cashmere.",
    material: "Cashmere",
    color: "Slate",
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 5,
    title: "Pleated Trousers",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop",
    price: "$165.00",
    category: "Suiting",
    desc: "Sharp tailoring with a comfortable relaxed fit.",
    material: "Wool",
    color: "Navy",
    sizes: ["30", "32", "34"]
  },
  {
    id: 6,
    title: "Classic Trench",
    image: "https://images.unsplash.com/photo-1591047139829-d91aec36bb6a?q=80&w=1920&auto=format&fit=crop",
    price: "$380.00",
    category: "Outerwear",
    desc: "Water-repellent gabardine with traditional details.",
    material: "Cotton",
    color: "Beige",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 7,
    title: "Leather Day Bag",
    image: "https://images.unsplash.com/photo-1584917033904-49382ed009a6?q=80&w=1935&auto=format&fit=crop",
    price: "$450.00",
    category: "Accessories",
    desc: "Full-grain pebbled leather with gold hardware.",
    material: "Leather",
    color: "Black",
    sizes: ["OS"]
  },
  {
    id: 8,
    title: "Raw Denim Jacket",
    image: "https://images.unsplash.com/photo-1551537482-f20300fc4eba?q=80&w=1974&auto=format&fit=crop",
    price: "$195.00",
    category: "Outerwear",
    desc: "Japanese selvedge denim, built to age beautifully.",
    material: "Denim",
    color: "Indigo",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 9,
    title: "Architectural Blazer",
    image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?q=80&w=1974&auto=format&fit=crop",
    price: "$295.00",
    category: "Suiting",
    desc: "Sharp angles meet soft Italian wool.",
    material: "Wool",
    color: "Ash",
    sizes: ["S", "M", "L"]
  },
  {
    id: 10,
    title: "Linen Wrap Skirt",
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1972&auto=format&fit=crop",
    price: "$145.00",
    category: "New Arrival",
    desc: "Breathable Belgian linen for warm afternoons.",
    material: "Linen",
    color: "Moss",
    sizes: ["XS", "S", "M"]
  },
  {
    id: 11,
    title: "Heavyweight Cotton Hoodie",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974&auto=format&fit=crop",
    price: "$160.00",
    category: "Lounge",
    desc: "Dense 450gsm organic cotton for ultimate structure.",
    material: "Cotton",
    color: "Ash",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 12,
    title: "Silk Slip Dress",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983&auto=format&fit=crop",
    price: "$280.00",
    category: "New Arrival",
    desc: "Bias-cut heavy silk with delicate straps.",
    material: "Silk",
    color: "Noir",
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 13,
    title: "Cashmere Beanie",
    image: "https://images.unsplash.com/photo-1575413001594-39962bb63301?q=80&w=1964&auto=format&fit=crop",
    price: "$85.00",
    category: "Accessories",
    desc: "Rib-knit Mongolian cashmere for refined warmth.",
    material: "Cashmere",
    color: "Camel",
    sizes: ["OS"]
  },
  {
    id: 14,
    title: "Pleated Wool Skirt",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1964&auto=format&fit=crop",
    price: "$220.00",
    category: "Suiting",
    desc: "High-waist architectural pleats in pinstripe wool.",
    material: "Wool",
    color: "Navy",
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 15,
    title: "Selvedge Denim Tote",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1974&auto=format&fit=crop",
    price: "$110.00",
    category: "Accessories",
    desc: "Rugged raw denim with reinforced leather handles.",
    material: "Denim",
    color: "Indigo",
    sizes: ["OS"]
  }
];

const CATEGORIES = ["All", "Outerwear", "Knitwear", "Suiting", "Lounge", "Accessories", "New Arrival"];
const MATERIALS = ["All", "Silk", "Wool", "Cotton", "Cashmere", "Denim", "Leather", "Linen"];
const COLORS = ["All", "Black", "White", "Ivory", "Charcoal", "Navy", "Slate", "Camel", "Beige", "Sand", "Indigo", "Ash", "Noir", "Moss"];
const SIZES = ["All", "XS", "S", "M", "L", "XL", "30", "32", "34", "OS"];

function ZoomImage({ src, alt, className = "", zoomLevel = 2 }: { src: string; alt: string; className?: string; zoomLevel?: number }) {
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [isToggled, setIsToggled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: ReactMouseEvent) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setOrigin({ x, y });
  };

  const active = isHovered || isToggled;

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden cursor-zoom-in ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(e) => {
        // If we are in the grid, we might not want to stop propagation 
        // to still trigger the select product action, but ZoomImage
        // itself is used in both places.
        // We'll toggle zoom but also allow the parent to handle the click.
        setIsToggled(!isToggled);
      }}
    >
      <motion.img 
        src={src} 
        alt={alt} 
        animate={{
          scale: active ? zoomLevel : 1,
        }}
        style={{
          transformOrigin: `${origin.x}% ${origin.y}%`
        }}
        transition={{ 
          type: "spring", 
          stiffness: 150, 
          damping: 25,
          mass: 0.5
        }}
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      
      <AnimatePresence>
        {(isToggled) && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-4 left-4 z-10 bg-brand-ink/90 backdrop-blur-md text-white text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1.5 flex items-center gap-2 shadow-2xl pointer-events-none"
          >
            <span>Focus Mode Active</span>
            <div className="w-1 h-1 bg-white rounded-full animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AIDesignLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative w-32 h-32 mb-12">
        {/* Architectural Loom Animation */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute inset-0 border border-brand-ink/20"
            animate={{
              rotate: [0, 90, 180, 270, 360],
              scale: [1, 1.2, 0.8, 1.1, 1],
              borderRadius: ["0%", "40%", "10%", "50%", "0%"],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear"
            }}
          />
        ))}
        
        {/* Weaving Threads */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <AnimatePresence>
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute bg-brand-ink/40 w-[1px] h-full"
                style={{ left: `${(i + 1) * 11}%` }}
                animate={{
                  y: [-100, 100],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut"
                }}
              />
            ))}
          </AnimatePresence>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="text-brand-ink" size={32} />
          </motion.div>
        </div>
      </div>
      
      <div className="text-center">
        <motion.p 
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-ink mb-4"
        >
          Architectural Synthesis
        </motion.p>
        <div className="flex gap-2 justify-center">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 h-1 bg-brand-ink rounded-full"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Shop() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<typeof INITIAL_PRODUCTS[0] | null>(null);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToHistory } = useRecentlyViewed();
  const { user, signIn } = useAuth();

  const [filters, setFilters] = useState({
    category: "All",
    material: "All",
    color: "All",
    size: "All"
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredProducts = products.filter(p => {
    const categoryMatch = filters.category === "All" || p.category === filters.category;
    const materialMatch = filters.material === "All" || p.material === filters.material;
    const colorMatch = filters.color === "All" || p.color === filters.color;
    const sizeMatch = filters.size === "All" || (p.sizes && p.sizes.includes(filters.size));
    return categoryMatch && materialMatch && colorMatch && sizeMatch;
  });

  const generateAIPiece = async () => {
    setIsGenerating(true);

    // Procedural "Loom" Audio Feedback using Web Audio API
    try {
      const AudioContextClass = (window.AudioContext || (window as any).webkitAudioContext);
      if (AudioContextClass) {
        const audioCtx = new AudioContextClass();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(220, audioCtx.currentTime); // Base frequent
        oscillator.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 3);
        
        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.015, audioCtx.currentTime + 0.1); // Very subtle
        gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 3);
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 3);
      }
    } catch (e) {
      console.log('Audio feedback suppressed by browser policy');
    }

    try {
      // 1. Generate Metadata
      const metadataResponse = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: 'Act as a high-end fashion creative director for "Luxe Collections", a premium brand defined by "quiet luxury", minimalist elegance, and neutral tones. Generate a new clothing piece that embodies these values. For the "imagePrompt", provide a highly technical photography prompt describing the garment\'s texture (e.g., heavy silk, boiled wool, brushed cashmere, fine linen), precise tailoring, specific lighting (soft natural light with subtle shadows), and a professional camera setup (85mm lens, f/2.8) in a minimalist architectural or luxury studio setting.',
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              price: { type: Type.STRING },
              category: { type: Type.STRING, enum: CATEGORIES.filter(c => c !== "All") },
              desc: { type: Type.STRING },
              material: { type: Type.STRING, enum: MATERIALS.filter(m => m !== "All") },
              color: { type: Type.STRING, enum: COLORS.filter(c => c !== "All") },
              sizes: { type: Type.ARRAY, items: { type: Type.STRING } },
              imagePrompt: { type: Type.STRING, description: "Highly technical photography prompt for the garment" }
            },
            required: ["title", "price", "category", "desc", "material", "color", "sizes", "imagePrompt"]
          }
        }
      });

      const metadata = JSON.parse(metadataResponse.text);

      // 2. Generate Image
      const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: `Professional high-fashion e-commerce photography. Subject: ${metadata.imagePrompt}. High-end editorial style, cinematic softbox lighting, sharp macro focus on fabric textures, clean minimalist background, 8k resolution, photorealistic, shot on medium format camera.` }],
        },
        config: {
          imageConfig: {
            aspectRatio: "3:4"
          }
        }
      });

      let imageUrl = "";
      for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      if (!imageUrl) {
        imageUrl = `https://picsum.photos/seed/${encodeURIComponent(metadata.title)}/600/800`;
      }

      const newProduct = {
        id: Date.now(),
        ...metadata,
        image: imageUrl
      };

      setProducts(prev => [newProduct, ...prev]);
    } catch (error) {
      console.error("AI Generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <PageWrapper>
      <div className="pt-40 pb-32 bg-white min-h-screen relative">
        <AnimatePresence>
          {isGenerating && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-xl flex items-center justify-center pt-20"
            >
              <AIDesignLoader />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted mb-4 block">Archive / 2024</span>
              <h1 className="text-5xl md:text-7xl font-light leading-tight text-brand-ink">
                The <span className="font-semibold italic font-display">Collection</span>
              </h1>
            </div>
            
            <div className="flex flex-col items-end gap-3">
              <button 
                onClick={user ? generateAIPiece : signIn}
                disabled={isGenerating}
                className="group flex items-center gap-3 px-8 py-4 bg-brand-ink text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all disabled:opacity-50"
              >
                {isGenerating ? (
                  <Loader2 className="animate-spin" size={14} />
                ) : (
                  <Sparkles size={14} className="group-hover:scale-125 transition-transform" />
                )}
                {isGenerating ? "Designing..." : user ? "AI Smart Design" : "Log in to Design"}
              </button>
              {!user && (
                <span className="text-[8px] font-bold text-brand-muted uppercase tracking-widest">
                  Members preserve designs in the cloud
                </span>
              )}
            </div>
          </div>

          <div className="space-y-12">
            {/* Advanced Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-8">
              {/* Category */}
              <div>
                <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-muted mb-6 flex items-center gap-2">
                  <div className="w-4 h-[1px] bg-brand-muted/30"></div>
                  Category
                </h3>
                <div className="flex flex-col gap-3">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setFilters(prev => ({ ...prev, category: cat }))}
                      className={`text-[10px] text-left uppercase tracking-widest font-bold transition-all ${
                        filters.category === cat 
                          ? 'text-brand-ink translate-x-2' 
                          : 'text-brand-muted hover:text-brand-ink hover:translate-x-1'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material */}
              <div>
                <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-muted mb-6 flex items-center gap-2">
                  <div className="w-4 h-[1px] bg-brand-muted/30"></div>
                  Materiality
                </h3>
                <div className="flex flex-wrap gap-2">
                  {MATERIALS.map(mat => (
                    <button
                      key={mat}
                      onClick={() => setFilters(prev => ({ ...prev, material: mat }))}
                      className={`text-[9px] px-3 py-1.5 border uppercase tracking-widest font-black transition-all ${
                        filters.material === mat 
                          ? 'bg-brand-ink text-white border-brand-ink' 
                          : 'border-brand-border text-brand-muted hover:border-brand-ink hover:text-brand-ink'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="md:col-span-1">
                <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-muted mb-6 flex items-center gap-2">
                  <div className="w-4 h-[1px] bg-brand-muted/30"></div>
                  Palette
                </h3>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map(col => (
                    <button
                      key={col}
                      onClick={() => setFilters(prev => ({ ...prev, color: col }))}
                      className={`text-[9px] px-3 py-1.5 border uppercase tracking-widest font-black transition-all ${
                        filters.color === col 
                          ? 'bg-brand-ink text-white border-brand-ink' 
                          : 'border-brand-border text-brand-muted hover:border-brand-ink hover:text-brand-ink'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-muted mb-6 flex items-center gap-2">
                  <div className="w-4 h-[1px] bg-brand-muted/30"></div>
                  Silhouette
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map(sz => (
                    <button
                      key={sz}
                      onClick={() => setFilters(prev => ({ ...prev, size: sz }))}
                      className={`w-10 h-10 flex items-center justify-center border text-[9px] font-black uppercase tracking-widest transition-all ${
                        filters.size === sz 
                          ? 'bg-brand-ink text-white border-brand-ink' 
                          : 'border-brand-border text-brand-muted hover:border-brand-ink hover:text-brand-ink'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center py-4 border-t border-brand-border">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-brand-muted">
                Displaying {filteredProducts.length} unique pieces
              </p>
              {(filters.category !== "All" || filters.material !== "All" || filters.color !== "All" || filters.size !== "All") && (
                <button 
                  onClick={() => setFilters({ category: "All", material: "All", color: "All", size: "All" })}
                  className="text-[9px] font-black uppercase tracking-[0.2em] text-brand-ink border-b border-brand-ink pb-0.5 hover:text-brand-muted hover:border-brand-muted transition-colors"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.05, duration: 0.8 }}
                className="group relative flex flex-col"
              >
                {product.id > 10 && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-ink text-white text-[8px] font-black uppercase tracking-[0.2em] shadow-xl">
                      <Sparkles size={10} className="text-white" />
                      AI Signature
                    </span>
                  </div>
                )}
                <div 
                  className="aspect-[3/4] overflow-hidden mb-8 relative bg-slate-100 group/img"
                  onClick={() => {
                    setSelectedProduct(product);
                    addToHistory(product);
                  }}
                >
                  <ZoomImage 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-brand-ink/0 group-hover/img:bg-brand-ink/5 transition-colors pointer-events-none" />
                  
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover/img:opacity-100 transition-opacity">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product);
                      }}
                      className="w-10 h-10 bg-white/90 backdrop-blur-md flex items-center justify-center rounded-full shadow-lg border border-brand-border hover:bg-white transition-colors"
                    >
                      <Heart 
                        size={16} 
                        className={isInWishlist(product.id) ? "fill-brand-ink text-brand-ink" : "text-brand-ink"} 
                      />
                    </button>
                    <div className="w-10 h-10 bg-white/90 backdrop-blur-md flex items-center justify-center rounded-full shadow-lg border border-brand-border">
                      <Maximize2 size={16} className="text-brand-ink" />
                    </div>
                  </div>

                  <button className="absolute bottom-6 left-6 right-6 py-4 bg-white/95 backdrop-blur-md text-brand-ink text-[10px] font-black uppercase tracking-widest opacity-0 translate-y-4 group-hover/img:opacity-100 group-hover/img:translate-y-0 transition-all duration-500 shadow-xl flex items-center justify-center gap-2">
                    <Maximize2 size={14} />
                    Quick Shop
                  </button>
                </div>
                
                <div className="flex flex-col flex-grow">
                  <div className="flex justify-between items-baseline mb-3">
                    <p className="text-[9px] text-brand-muted uppercase tracking-[0.3em] font-black">{product.category}</p>
                    <p className="text-xs font-bold text-brand-ink">{product.price}</p>
                  </div>
                  
                  <div className="min-h-[3rem] mb-2">
                    <h3 className="text-lg font-semibold tracking-tight text-brand-ink hover:text-brand-accent transition-colors flex items-start justify-between gap-4">
                      <span className="line-clamp-2 leading-tight">{product.title}</span>
                      <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all shrink-0 mt-1" />
                    </h3>
                  </div>
                  
                  <p className="text-xs text-brand-muted font-medium line-clamp-2 min-h-[2rem]">{product.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center border border-dashed border-brand-border">
            <p className="text-brand-muted uppercase tracking-widest text-xs font-bold font-sans">No pieces found in this category.</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <QuickViewModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
      </AnimatePresence>
    </div>
    </PageWrapper>
  );
}

function QuickViewModal({ product, onClose }: { product: typeof INITIAL_PRODUCTS[0]; onClose: () => void }) {
  const [modalZoom, setModalZoom] = useState(2.5);
  const [isTransforming, setIsTransforming] = useState(false);
  const [transformedImage, setTransformedImage] = useState<string | null>(null);
  const [activeStyle, setActiveStyle] = useState<string | null>(null);
  const { toggleWishlist, isInWishlist } = useWishlist();

  const ART_STYLES = [
    { name: "Original", prompt: "" },
    { name: "Impressionism", prompt: "in the style of Impressionism, soft brushstrokes, dappled light, Monet-inspired palette" },
    { name: "Cubism", prompt: "in the style of Cubism, fragmented geometric planes, multiple perspectives, Picasso-inspired structural analysis" },
    { name: "Brutalism", prompt: "in the style of architectural Brutalism, raw textures, monochromatic concrete tones, sharp shadows, structural honesty" },
    { name: "Surrealism", prompt: "in the style of Surrealism, dreamlike atmosphere, impossible draping, Dali-inspired melting textures or floating elements" },
    { name: "Bauhaus", prompt: "in the style of Bauhaus, primary colors, clean geometric shapes, functional minimalism, Kandinsky-inspired balance" }
  ];

  const applyStyle = async (styleName: string, stylePrompt: string) => {
    if (styleName === "Original") {
      setTransformedImage(null);
      setActiveStyle("Original");
      return;
    }

    setIsTransforming(true);
    setActiveStyle(styleName);
    try {
      const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: `High-fashion garment reimagined: ${product.title}. The piece is made of ${product.material} in ${product.color}. SPECIAL ARTISTIC STYLE: ${stylePrompt}. Maintain the core silhouette of the garment but express it through this artistic movement. Photorealistic quality, 8k, museum exhibition lighting.` }],
        },
        config: {
          imageConfig: {
            aspectRatio: "3:4"
          }
        }
      });

      let imageUrl = "";
      for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      if (imageUrl) {
        setTransformedImage(imageUrl);
      }
    } catch (error) {
      console.error("Style transformation failed:", error);
    } finally {
      setIsTransforming(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-6 md:p-12 overflow-y-auto"
    >
      <div className="absolute inset-0 bg-brand-ink/40 backdrop-blur-sm" onClick={onClose} />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white w-full max-w-6xl relative z-10 grid grid-cols-1 md:grid-cols-2 shadow-2xl overflow-hidden"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-12 h-12 bg-white flex items-center justify-center hover:bg-slate-50 transition-colors shadow-lg border border-brand-border"
        >
          <X size={20} className="text-brand-ink" />
        </button>

        {/* Product Image Section */}
        <div className="relative group/modal-img bg-slate-100 aspect-square md:aspect-auto">
          <AnimatePresence mode="wait">
            {isTransforming ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-10 bg-white/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-8"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 border-2 border-brand-ink rounded-full animate-ping opacity-20 absolute inset-0" />
                  <div className="w-16 h-16 border-2 border-brand-ink rounded-full flex items-center justify-center bg-white relative z-10">
                    <Sparkles className="text-brand-ink animate-pulse" size={24} />
                  </div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-ink mb-2">Reimagining through {activeStyle}</p>
                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-brand-muted">Architectural Synthesis in progress</p>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <ZoomImage 
            src={transformedImage || product.image} 
            alt={product.title} 
            className="w-full h-full"
            zoomLevel={modalZoom}
          />
          
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/90 backdrop-blur-md px-6 py-3 border border-brand-border shadow-xl opacity-0 group-hover/modal-img:opacity-100 transition-opacity">
            <span className="text-[10px] font-black uppercase tracking-widest text-brand-muted shrink-0">Zoom Intensity</span>
            <div className="flex items-center gap-4 border-l border-brand-border pl-4">
              <button onClick={() => setModalZoom(prev => Math.max(1.5, prev - 0.5))} className="hover:text-brand-ink transition-colors">
                <Minus size={14} />
              </button>
              <span className="text-xs font-mono w-8 text-center">{modalZoom.toFixed(1)}x</span>
              <button onClick={() => setModalZoom(prev => Math.min(5, prev + 0.5))} className="hover:text-brand-ink transition-colors">
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="p-10 md:p-16 flex flex-col justify-center overflow-y-auto max-h-[90vh]">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted">{product.category}</span>
              {(product.id > 10 || transformedImage) && (
                <span className="flex items-center gap-1.5 px-2 py-1 bg-brand-ink text-white text-[8px] font-black uppercase tracking-[0.2em]">
                  <Sparkles size={8} />
                  {transformedImage ? `${activeStyle} Vision` : "AI Crafted"}
                </span>
              )}
            </div>
            <h2 className="text-3xl md:text-5xl font-display italic tracking-tight text-brand-ink mb-4">{product.title}</h2>
            <p className="text-lg font-bold text-brand-ink mb-8">{product.price}</p>
            <p className="text-brand-muted text-sm leading-relaxed mb-8">{product.desc}</p>
          </div>

          {/* Style Transfer Controls */}
          <div className="mb-12">
            <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-muted mb-4 flex items-center gap-2">
              Artistic Reimagine <Sparkles size={10} className="text-brand-ink" />
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {ART_STYLES.map(style => (
                <button 
                  key={style.name}
                  onClick={() => applyStyle(style.name, style.prompt)}
                  disabled={isTransforming}
                  className={`py-3 text-[8px] font-black uppercase tracking-widest border transition-all ${
                    activeStyle === style.name 
                      ? 'bg-brand-ink text-white border-brand-ink' 
                      : 'border-brand-border text-brand-muted hover:border-brand-ink hover:text-brand-ink'
                  } disabled:opacity-50`}
                >
                  {style.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-12">
            <div>
              <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-muted mb-3">Composition</h4>
              <p className="text-xs font-bold text-brand-ink">{product.material}</p>
            </div>
            <div>
              <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-muted mb-3">Colorway</h4>
              <p className="text-xs font-bold text-brand-ink">{product.color}</p>
            </div>
          </div>

          <div className="mb-12">
            <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-muted mb-4">Select Silhouette</h4>
            <div className="flex flex-wrap gap-3">
              {product.sizes?.map(size => (
                <button 
                  key={size}
                  className="w-12 h-12 flex items-center justify-center border border-brand-border text-[10px] font-black hover:border-brand-ink hover:text-brand-ink transition-all"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button className="flex-grow py-5 bg-brand-ink text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-slate-800 transition-all shadow-xl flex items-center justify-center gap-3">
              <ShoppingBag size={16} />
              Add to Archive
            </button>
            <button 
              onClick={() => toggleWishlist(product)}
              className="w-16 h-16 border border-brand-border flex items-center justify-center hover:border-brand-ink transition-all group"
            >
              <Heart 
                size={20} 
                className={isInWishlist(product.id) ? "fill-brand-ink text-brand-ink" : "text-brand-ink group-hover:scale-110 transition-transform"} 
              />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
