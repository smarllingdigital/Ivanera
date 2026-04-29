import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { motion } from 'motion/react';
import { BookOpen, Monitor, ShieldCheck, Zap } from 'lucide-react';

const courses = [
  {
    title: 'RES Roadmap',
    desc: 'The essential blueprint for new agents to clear examinations and kickstart their career with confidence.',
    icon: BookOpen,
    image: 'https://images.unsplash.com/photo-1544716124-7392a81de332?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Aquance Series',
    desc: 'Advanced sales mastery and psychological closing techniques for high-net-worth consultations.',
    icon: ShieldCheck,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Digital Mastery',
    desc: 'Leveraging AI, performance marketing, and personal branding to dominate the digital landscape.',
    icon: Monitor,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Leader Series',
    desc: 'Scale your influence. Transitioning from top producer to a multi-divisional leader.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Trainings() {
  return (
    <main className="bg-brand-offwhite min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 bg-brand-navy text-brand-offwhite">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-brand-gold uppercase tracking-[0.4em] font-medium text-sm mb-6 block">
              The ILA Formula
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-black mb-8 leading-tight">
              Training & Systems
            </h1>
            <p className="text-brand-offwhite/70 text-lg font-light max-w-2xl mx-auto leading-relaxed">
              We don't just teach real estate; we build business empires. Our curriculum is designed to take agents at any stage and elevate them into elite producers.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col md:flex-row bg-white border border-brand-gold/10 overflow-hidden group hover:border-brand-gold transition-all duration-500 shadow-sm hover:shadow-xl"
              >
                <div className="md:w-2/5 relative overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="md:w-3/5 p-10 flex flex-col justify-center">
                  <div className="text-brand-gold mb-6">
                    <course.icon size={32} />
                  </div>
                  <h3 className="text-2xl font-serif font-black text-brand-navy mb-4 uppercase tracking-tight">
                    {course.title}
                  </h3>
                  <p className="text-brand-navy/60 font-light leading-relaxed mb-8">
                    {course.desc}
                  </p>
                  <button className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-navy border-b border-brand-navy/20 w-fit pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors">
                    View Module Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-navy overflow-hidden relative">
         <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 flex items-center justify-center">
            <Zap size={400} className="text-brand-gold" />
         </div>
         <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="md:w-1/2">
                <h2 className="text-4xl md:text-5xl font-serif font-black text-brand-offwhite mb-8">
                  Live Masterclasses
                </h2>
                <p className="text-brand-offwhite/60 text-lg font-light mb-12 italic">
                  "The energy in the room is non-negotiable. We believe in immersive, high-stakes learning that pushes you beyond your comfort zone."
                </p>
                <div className="bg-brand-gold/10 border-l-4 border-brand-gold p-8">
                  <p className="text-brand-offwhite font-medium mb-2 uppercase tracking-widest text-xs">Next Session</p>
                  <p className="text-2xl font-serif text-brand-gold">Digital Acceleration Series</p>
                  <p className="text-brand-offwhite/60 text-sm mt-4">May 15th, 2024 • ERA APAC Centre</p>
                </div>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
