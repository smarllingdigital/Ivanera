import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { motion } from 'motion/react';
import { Send, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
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
              Get in Touch
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-black mb-8 leading-tight">
              Start Your <span className="text-brand-gold italic">Legacy</span>
            </h1>
            <p className="text-brand-offwhite/70 text-lg font-light max-w-2xl mx-auto leading-relaxed">
              Whether you're looking to join the advisory or consulting on high-value properties, we are here to guide your next move.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-serif font-black text-brand-navy mb-12 uppercase">Contact Office</h2>
            <div className="space-y-12">
              <div className="flex items-start space-x-6">
                <div className="bg-brand-navy text-brand-gold p-4">
                  <MapPin size={24} />
                </div>
                <div>
                   <h4 className="text-xs font-black uppercase tracking-[0.2em] text-brand-gold mb-2">Location</h4>
                   <p className="text-brand-navy/70 leading-relaxed">ERA APAC Centre, 450 Lorong 6 Toa Payoh,<br />Singapore 319394</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-brand-navy text-brand-gold p-4">
                  <Phone size={24} />
                </div>
                <div>
                   <h4 className="text-xs font-black uppercase tracking-[0.2em] text-brand-gold mb-2">WhatsApp</h4>
                   <p className="text-brand-navy/70 leading-relaxed font-bold">+65 8000 0000</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-brand-navy text-brand-gold p-4">
                  <Mail size={24} />
                </div>
                <div>
                   <h4 className="text-xs font-black uppercase tracking-[0.2em] text-brand-gold mb-2">Email</h4>
                   <p className="text-brand-navy/70 leading-relaxed">ivanlam.era@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="mt-16 p-10 bg-brand-navy text-brand-offwhite">
                <h3 className="text-2xl font-serif mb-4">Want a direct response?</h3>
                <p className="text-brand-offwhite/50 text-sm mb-8 font-light italic">"I personally review every recruitment inquiry. Let's talk about your vision." — Ivan Lam</p>
                <a
                    href="#"
                    className="inline-flex items-center bg-brand-gold text-brand-navy px-8 py-4 font-black uppercase tracking-[0.2em] text-xs group"
                >
                    Chat on WhatsApp
                    <MessageCircle size={16} className="ml-2 group-hover:scale-110 transition-transform" />
                </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 shadow-2xl border border-brand-gold/10"
          >
            <h2 className="text-3xl font-serif font-black text-brand-navy mb-8 uppercase">Send Inquiry</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-brand-navy/40">First Name</label>
                  <input type="text" className="w-full bg-brand-offwhite border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-brand-navy/40">Last Name</label>
                  <input type="text" className="w-full bg-brand-offwhite border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-navy/40">Email Address</label>
                <input type="email" className="w-full bg-brand-offwhite border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-navy/40">I am a...</label>
                <select className="w-full bg-brand-offwhite border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none transition-all">
                    <option>Prospective Agent</option>
                    <option>Existing Agent looking to join</option>
                    <option>Property Seller / Investor</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-navy/40">Message</label>
                <textarea rows={4} className="w-full bg-brand-offwhite border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none transition-all resize-none"></textarea>
              </div>
              <button className="w-full bg-brand-navy text-brand-offwhite py-5 font-black uppercase tracking-[0.3em] text-sm hover:bg-brand-gold hover:text-brand-navy transition-all duration-300 flex items-center justify-center">
                Submit Inquiry
                <Send size={16} className="ml-3" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
