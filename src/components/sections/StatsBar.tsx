import { motion } from 'motion/react';

const stats = [
  { label: 'Associates', value: '400+' },
  { label: 'Divisions', value: '15' },
  { label: 'Years Excellence', value: '10+' },
  { label: 'Senior Director', value: 'No. 1' },
];

export default function StatsBar() {
  return (
    <div className="bg-brand-navy border-y border-brand-gold/20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-serif font-black text-brand-gold mb-2 uppercase tracking-tighter">
                {stat.value}
              </div>
              <div className="text-[10px] md:text-xs font-sans font-medium text-brand-offwhite/50 uppercase tracking-[0.3em]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
