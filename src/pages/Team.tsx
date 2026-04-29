import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { motion } from 'motion/react';

const leaders = [
  { name: 'Adam Zheng', role: 'Division Director', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600' },
  { name: 'Sarah Tan', role: 'Associate Director', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600' },
  { name: 'Marcus Lim', role: 'Branch Director', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600' },
  { name: 'Elena Khoo', role: 'Associate Partner', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=600' },
];

export default function Team() {
  return (
    <main className="bg-brand-offwhite min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 bg-brand-navy text-brand-offwhite">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-end justify-between items-center text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-12 md:mb-0"
          >
            <span className="text-brand-gold uppercase tracking-[0.4em] font-medium text-sm mb-6 block">
              The ILA Collective
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-black leading-tight">
              Our <span className="text-brand-gold italic underline decoration-1 underline-offset-8">Leaders</span>
            </h1>
          </motion.div>
          <div className="max-w-md">
            <p className="text-brand-offwhite/60 font-light leading-relaxed">
              Meet the elite forces behind the success of Ivan Lam Advisory. A collective of high-performers driven by integrity and results.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {leaders.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 border-[20px] border-transparent group-hover:border-brand-navy/20 transition-all duration-500 pointer-events-none" />
                </div>
                <h3 className="text-xl font-serif font-black text-brand-navy uppercase tracking-tight mb-1 group-hover:text-brand-gold transition-colors">
                  {leader.name}
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] font-medium text-brand-navy/40">
                  {leader.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6 text-center">
             <div className="grid md:grid-cols-3 gap-12">
                {[
                    { label: 'Integrity', desc: 'Doing the right thing, even when no one is watching.' },
                    { label: 'Excellence', desc: 'Settling for nothing less than world-class results.' },
                    { label: 'Unity', desc: 'Growing together as one cohesive, unstoppable force.' },
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        className="p-10 border border-brand-gold/10"
                        whileHover={{ y: -10, borderColor: '#B8972E' }}
                    >
                        <h4 className="text-brand-gold font-serif text-2xl font-black mb-4 uppercase">{item.label}</h4>
                        <p className="text-brand-offwhite/50 font-light leading-relaxed">{item.desc}</p>
                    </motion.div>
                ))}
             </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
