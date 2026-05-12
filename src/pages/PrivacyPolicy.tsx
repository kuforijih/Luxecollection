import { motion } from 'motion/react';
import PageWrapper from '../components/PageWrapper';

export default function PrivacyPolicy() {
  return (
    <PageWrapper>
    <div className="pt-40 pb-32 px-6 max-w-7xl mx-auto font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl"
      >
        <span className="text-brand-muted uppercase tracking-[0.3em] text-xs font-bold mb-6 block">Legal Compliance</span>
        <h1 className="text-5xl font-light leading-tight text-brand-ink mb-12">Privacy <span className="font-semibold italic font-display">Policy</span></h1>
        
        <div className="prose prose-slate max-w-none text-brand-muted leading-relaxed space-y-8 font-medium">
          <p className="text-lg text-brand-ink font-semibold">
            At Luxe Collections, we value your privacy and are committed to protecting your personal information.
          </p>

          <p>
            We may collect personal information such as your name, email address, and phone number when you interact with our website or services.
          </p>

          <div>
            <h3 className="text-brand-ink text-xl font-display font-semibold mb-4 italic">How we use your information:</h3>
            <ul className="list-disc pl-5 space-y-3">
              <li>Process orders</li>
              <li>Send order confirmations and updates</li>
              <li>Provide customer support</li>
              <li>Send verification codes (OTP) via SMS for secure account access</li>
            </ul>
          </div>

          <div>
            <h3 className="text-brand-ink text-xl font-display font-semibold mb-4 italic">Data Security</h3>
            <p>
              We implement industry-standard security measures to ensure that your data is safe with us. We do not sell or share your personal information with third parties for marketing purposes.
            </p>
          </div>

          <div>
            <h3 className="text-brand-ink text-xl font-display font-semibold mb-4 italic">Compliance</h3>
            <p>
              Luxe Collections LLC operates this website in full compliance with industry regulations, including TFN and A2P messaging standards, to ensure transparent communication with our customers.
            </p>
          </div>

          <div className="pt-10 border-t border-brand-border">
            <p className="text-xs uppercase tracking-widest font-bold text-brand-ink">
              Last Updated: May 2026
            </p>
          </div>
        </div>
      </motion.div>
    </div>
    </PageWrapper>
  );
}
