import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-brand-navy">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Office Background"
          className="w-full h-full object-cover opacity-30 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-brand-gold uppercase tracking-[0.4em] font-medium text-sm mb-6 block"
          >
            Era's Youngest Senior Director
          </motion.span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-offwhite leading-[1.1] mb-8 font-black">
            Building Singapore’s <br />
            <span className="text-brand-gold italic">Next Generation</span> <br />
            of Leaders.
          </h1>
          <p className="text-brand-offwhite/70 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-xl">
            Led by Ivan Lam, we provide the mentorship, systems, and culture to turn ambition into a million-dollar career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="bg-brand-gold text-brand-navy px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-white transition-colors flex items-center justify-center group"
            >
              Join the Team
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ChevronRight className="ml-2 w-5 h-5" />
              </motion.span>
            </Link>
            <Link
              to="/trainings"
              className="border border-brand-offwhite/30 text-brand-offwhite px-8 py-4 text-sm font-bold tracking-widest uppercase hover:border-brand-gold hover:text-brand-gold transition-colors flex items-center justify-center"
            >
              Discover the ILA Formula
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden md:block relative"
        >
          {/* Circular Frame for Portrait */}
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
             <div className="absolute -inset-4 border border-brand-gold/30 rounded-3xl -rotate-3 z-0" />
             <div className="absolute inset-0 bg-brand-gold/10 rounded-3xl rotate-3 z-0" />
             <div className="relative rounded-3xl overflow-hidden shadow-2xl h-full z-10 border border-brand-gold/20">
               <img
                 src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000"
                 alt="Ivan Lam Portrait"
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
