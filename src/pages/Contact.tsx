import { motion } from 'motion/react';
import { Mail, ShieldCheck } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

export default function Contact() {
  return (
    <PageWrapper>
    <div className="pt-40 pb-32 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-20"
      >
        <div>
          <span className="text-brand-muted uppercase tracking-[0.3em] text-xs font-bold mb-6 block">Support</span>
          <h1 className="text-5xl md:text-7xl font-light leading-tight text-brand-ink mb-12">Contact <span className="font-semibold italic font-display">Us</span></h1>
          <p className="text-brand-muted text-lg mb-12 max-w-sm leading-relaxed font-medium">
            Have questions about an order or our collections? Our concierge team is here to assist you.
          </p>

          <div className="space-y-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-slate-100 flex items-center justify-center mr-6 border border-brand-border shrink-0">
                <Mail size={20} className="text-brand-ink" />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest mb-1 font-bold">Email</h3>
                <p className="text-brand-muted font-medium">support@luxecollections.com</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-emerald-50 flex items-center justify-center mr-6 border border-emerald-100 shrink-0">
                <ShieldCheck size={20} className="text-emerald-700" />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest mb-1 font-bold font-display italic">Boutique Cloud Sync</h3>
                <p className="text-brand-muted text-sm leading-relaxed font-medium">
                  Authentication and data persistence are managed via secure Firebase instances in europe-west1.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-12">
          <form className="space-y-6">
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] mb-2 block font-bold">Full Name</label>
              <input 
                type="text" 
                className="w-full bg-slate-50 border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-ink transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] mb-2 block font-bold">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-slate-50 border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-ink transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] mb-2 block font-bold">Message</label>
              <textarea 
                rows={5}
                className="w-full bg-slate-50 border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-ink transition-colors resize-none"
                placeholder="How can we help you?"
              />
            </div>
            <button className="w-full py-4 bg-brand-ink text-white uppercase tracking-widest text-xs font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
              Send Message
            </button>
          </form>
        </div>
      </motion.div>
    </div>
    </PageWrapper>
  );
}
