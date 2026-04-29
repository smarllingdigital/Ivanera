import { motion } from 'motion/react';
import { Award, Star, Trophy } from 'lucide-react';

const awards = [
  {
    title: 'ERA Youngest Senior Director',
    year: '2024',
    category: 'Leadership',
    icon: Trophy,
  },
  {
    title: 'Top 5 Senior Director',
    year: '2025',
    category: 'Division Performance',
    icon: Award,
  },
  {
    title: 'Millionaire Award',
    year: '2024',
    category: 'Individual Sales',
    icon: Star,
  },
];

export default function AwardsGrid() {
  return (
    <section className="py-24 bg-brand-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
          <div>
            <span className="text-brand-gold uppercase tracking-[0.4em] font-medium text-sm mb-4 block text-shadow-gold">
              Social Proof
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-offwhite font-black">
              Excellence Defined
            </h2>
          </div>
          <button className="text-brand-gold overflow-hidden group flex items-center tracking-widest uppercase text-xs font-bold">
            <span className="relative inline-block transition-transform duration-300 group-hover:-translate-x-2">
              View All Accolades
            </span>
            <div className="w-10 h-px bg-brand-gold ml-4 transition-transform duration-300 group-hover:scale-x-150 origin-left" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {awards.map((award, index) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-brand-offwhite/5 border border-brand-gold/10 p-10 relative overflow-hidden group hover:border-brand-gold transition-colors"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <award.icon size={120} />
              </div>
              <span className="text-brand-gold font-serif italic text-lg mb-4 block">
                {award.year}
              </span>
              <h3 className="text-2xl font-serif font-bold text-brand-offwhite mb-2 leading-tight">
                {award.title}
              </h3>
              <p className="text-brand-offwhite/40 uppercase tracking-[0.2em] text-[10px] font-bold">
                {award.category}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
