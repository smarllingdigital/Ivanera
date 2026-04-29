import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { motion } from 'motion/react';
import { Trophy, Star, Award, Medal, Crown, Target } from 'lucide-react';

const achievements = [
  { year: '2025', title: 'Top 5 Senior Director of Agency', body: 'ERA Singapore Annual Awards', icon: Crown },
  { year: '2024', title: 'Millionaire Award', body: 'Personal Sales Excellence', icon: Medal },
  { year: '2024', title: 'Centurion Division', body: 'Top Performing Division', icon: Trophy },
  { year: '2023', title: 'Youngest Senior Director Promotion', body: 'Strategic Leadership Milestone', icon: Star },
  { year: '2022', title: 'Top Recruitment Award', body: 'Division Growth Excellence', icon: Target },
  { year: '2021', title: 'Diamond Achiever', body: 'High Volume Sales Recognition', icon: Award },
];

export default function Awards() {
  return (
    <main className="bg-brand-navy min-h-screen">
      <Navbar />

      <section className="pt-40 pb-24 relative">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
          <Trophy size={600} className="text-brand-gold" />
        </div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className="text-brand-gold uppercase tracking-[0.4em] font-medium text-sm mb-6 block">
              The Proof
            </span>
            <h1 className="text-5xl md:text-8xl font-serif font-black text-brand-offwhite mb-8">
              Awards & <br />
              <span className="text-brand-gold italic">Accolades</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-brand-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group border border-brand-navy/10 p-12 hover:bg-brand-navy hover:text-brand-offwhite transition-all duration-500 flex flex-col items-center text-center"
              >
                <div className="mb-8 text-brand-gold group-hover:scale-110 transition-transform duration-500">
                  <item.icon size={48} strokeWidth={1} />
                </div>
                <span className="font-serif italic text-brand-gold text-2xl mb-2">{item.year}</span>
                <h3 className="text-xl font-serif font-black mb-4 uppercase tracking-tight">{item.title}</h3>
                <p className="text-brand-navy/50 group-hover:text-brand-offwhite/50 font-light text-sm tracking-widest uppercase">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
