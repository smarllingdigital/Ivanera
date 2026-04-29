import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import StatsBar from '../components/sections/StatsBar';
import Pillars from '../components/sections/Pillars';
import AwardsGrid from '../components/sections/AwardsGrid';
import CultureTeaser from '../components/sections/CultureTeaser';
import { motion } from 'motion/react';
import { ChevronRight, MessageCircle } from 'lucide-react';

export default function Home() {
  return (
    <main className="bg-brand-navy">
      <Navbar />
      <Hero />
      <StatsBar />
      <Pillars />
      <AwardsGrid />
      <CultureTeaser />

      {/* Recruitment CTA Section */}
      <section className="py-32 bg-brand-offwhite border-t border-brand-gold/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#B8972E_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-serif text-brand-navy font-black mb-8 leading-tight">
              Ready to grow your career <span className="italic">beyond limits</span>?
            </h2>
            <p className="text-brand-navy/60 text-xl font-light leading-relaxed mb-12 max-w-2xl mx-auto">
              Take the first step toward a high-performance real estate career with a mentor who has walked the path.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a
                href="#"
                className="bg-brand-navy text-brand-offwhite px-10 py-5 text-sm font-bold tracking-widest uppercase hover:bg-brand-gold hover:text-brand-navy transition-all duration-300 shadow-2xl flex items-center justify-center"
              >
                Join the Team
                <ChevronRight className="ml-2 w-5 h-5" />
              </a>
              <a
                href="#"
                className="border-2 border-brand-navy text-brand-navy px-10 py-5 text-sm font-bold tracking-widest uppercase hover:bg-brand-navy hover:text-brand-offwhite transition-all duration-300 flex items-center justify-center"
              >
                WhatsApp Advisor
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a
        href="#"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 group"
      >
        <span className="absolute right-full mr-4 bg-white text-brand-navy px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
          Chat with Ivan
        </span>
        <MessageCircle size={32} fill="white" />
      </a>

      <Footer />
    </main>
  );
}
