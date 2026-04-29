import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { motion } from 'motion/react';

export default function About() {
  return (
    <main className="bg-brand-offwhite min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 bg-brand-navy relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-brand-gold uppercase tracking-[0.4em] font-medium text-sm mb-6 block">
              The Visionary
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-brand-offwhite font-black mb-8 leading-tight">
              About Ivan Lam
            </h1>
            <p className="text-brand-offwhite/70 text-lg font-light leading-relaxed">
              Leading the charges at ERA, Ivan is the youngest Senior Director of Agency, driven by a philosophy of radical transparency and systematic success.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute -inset-4 border border-brand-gold/20" />
              <img
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1000"
                alt="Ivan Leadership"
                className="relative z-10 w-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-serif font-black text-brand-navy mb-8 uppercase tracking-tight">
              A Journey of Relentless Ambition
            </h2>
            <div className="space-y-6 text-brand-navy/70 leading-relaxed font-light">
              <p>
                Beginning his career in 2014, Ivan quickly rose through the ranks of Singapore's real estate industry. His journey from a rookie agent to ERA's youngest Senior Director is a testament to the power of structured mentorship and a clear "success formula."
              </p>
              <p>
                Ivan's approach is defined by what he calls "No-gatekeeping Leadership." He believes that by sharing the exact strategies that built his career, he can empower others to achieve the same—or greater—milestones.
              </p>
              <p>
                Today, Ivan Lam Advisory (ILA) stands as a beacon of high-performance culture, housing over 400 associates across multiple divisions, all committed to a shared vision of professional excellence.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8 py-8 border-y border-brand-gold/20">
              <div>
                <div className="text-3xl font-serif font-black text-brand-navy">2014</div>
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-gold">Career Start</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-black text-brand-navy">2024</div>
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-gold">Senior Director</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-brand-navy text-brand-offwhite">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-black mb-12">The Philosophy</h2>
          <div className="grid md:grid-cols-2 gap-12 text-left">
            <div className="p-8 border border-brand-gold/20">
              <h3 className="text-brand-gold uppercase tracking-[0.2em] text-xs font-bold mb-4">01. Practical Strategies</h3>
              <p className="font-light text-brand-offwhite/60">No fluff. Only real-world techniques that have been tested and proven across thousands of transactions.</p>
            </div>
            <div className="p-8 border border-brand-gold/20">
              <h3 className="text-brand-gold uppercase tracking-[0.2em] text-xs font-bold mb-4">02. Radical Sharing</h3>
              <p className="font-light text-brand-offwhite/60">Success leaves clues. We share every blueprint, script, and system to ensure our team grows together.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
