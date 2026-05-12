import { motion } from 'motion/react';
import PageWrapper from '../components/PageWrapper';

export default function About() {
  return (
    <PageWrapper>
    <div className="pt-40 pb-32 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl"
      >
        <span className="text-brand-muted uppercase tracking-[0.3em] text-xs font-bold mb-6 block">Our Story</span>
        <h1 className="text-5xl md:text-7xl font-light leading-tight text-brand-ink mb-12">Luxe Collections <br/><span className="font-semibold italic font-display">LLC</span></h1>
        
        <div className="space-y-8 text-brand-muted text-lg leading-relaxed font-medium">
          <p>
            Luxe Collections is a fashion brand operated by Luxe Collections LLC. We are committed to delivering stylish, 
            high-quality clothing to customers while ensuring a seamless and secure shopping experience.
          </p>
          <p>
            Our mission is to combine elegance with affordability, offering fashion that fits every lifestyle. 
            From the meticulous selection of fabrics to the final finishing touch, we ensure that every piece meets the 
            highest standards of craftsmanship.
          </p>
          <p>
            At Luxe Collections, we bring you carefully curated fashion pieces designed to combine comfort, elegance, and style. 
            Whether you’re shopping for everyday wear or special occasions, our collection is crafted to meet modern fashion needs.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="glass-card p-10">
            <h3 className="text-brand-ink text-xs uppercase tracking-widest font-bold mb-4">01 / Premium Quality</h3>
            <p className="text-brand-muted text-sm leading-relaxed font-medium">
              Every garment in our collection is sourced from the finest materials, ensuring longevity and luxury feel.
            </p>
          </div>
          <div className="glass-card p-10">
            <h3 className="text-brand-ink text-xs uppercase tracking-widest font-bold mb-4">02 / Secure Shopping</h3>
            <p className="text-brand-muted text-sm leading-relaxed font-medium">
              We utilize advanced verification systems and order updates to keep your shopping journey safe and transparent.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
    </PageWrapper>
  );
}
