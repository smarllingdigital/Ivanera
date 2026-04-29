import { motion } from 'motion/react';
import { Target, Users, BookOpen, TrendingUp } from 'lucide-react';

const pillars = [
  {
    title: 'Mentorship',
    desc: 'Transparent, "no-gatekeeping" guidance from Singapore\'s youngest leaders.',
    icon: Users,
    number: '01',
  },
  {
    title: 'Proven Formula',
    desc: 'Structured systems designed to scale from zero to high-performance.',
    icon: Target,
    number: '02',
  },
  {
    title: 'Team Culture',
    desc: 'A collaborative ecosystem of open sharing and mutual growth.',
    icon: BookOpen,
    number: '03',
  },
  {
    title: 'Agent Success',
    desc: 'A consistent track record of developing homegrown millionaires.',
    icon: TrendingUp,
    number: '04',
  },
];

export default function Pillars() {
  return (
    <section className="py-24 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-brand-gold uppercase tracking-[0.4em] font-medium text-sm mb-4 block">
            Why Join Us
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-navy font-black">
            The ILA Success Pillars
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-12">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="text-6xl font-serif font-black text-brand-gold/10 absolute -top-8 -left-4 z-0 group-hover:text-brand-gold/20 transition-colors">
                {pillar.number}
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-brand-navy text-brand-gold flex items-center justify-center mb-6">
                  <pillar.icon size={24} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-brand-navy mb-4">
                  {pillar.title}
                </h3>
                <p className="text-brand-navy/60 leading-relaxed font-light">
                  {pillar.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
