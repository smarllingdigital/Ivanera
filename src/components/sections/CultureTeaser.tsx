import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function CultureTeaser() {
  return (
    <section className="py-24 bg-brand-offwhite relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 border-l border-t border-brand-gold/20" />
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200"
              alt="Team Culture"
              className="w-full grayscale hover:grayscale-0 transition-all duration-700 rounded-none shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-r border-b border-brand-gold/20" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 md:order-2"
        >
          <span className="text-brand-gold uppercase tracking-[0.4em] font-medium text-sm mb-4 block">
            The ILA Culture
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-navy font-black mb-8 leading-tight">
            Join a Winning <br />
            <span className="italic">High-Performance</span> <br />
            Environment.
          </h2>
          <p className="text-brand-navy/60 text-lg font-light leading-relaxed mb-10">
            Success is not a solo journey. At ILA, we believe in the power of collective growth. Our team is built on open sharing, radical transparency, and a relentless pursuit of excellence.
          </p>
          <Link
            to="/team"
            className="inline-flex items-center text-brand-navy font-bold tracking-[0.3em] uppercase text-xs group"
          >
            Meet the Leaders
            <motion.div
              className="ml-4 w-12 h-px bg-brand-navy"
              whileHover={{ width: 64 }}
            />
            <ChevronRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
