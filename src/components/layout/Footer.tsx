import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-brand-offwhite py-20 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex flex-col mb-8">
              <span className="text-2xl font-serif font-black text-brand-gold tracking-tighter uppercase leading-none">
                Ivan Lam
              </span>
              <span className="text-xs font-sans font-light text-brand-offwhite/60 tracking-[0.3em] uppercase mt-1">
                Advisory
              </span>
            </Link>
            <p className="text-brand-offwhite/40 max-w-sm font-light leading-relaxed mb-8">
              Empowering the next generation of real estate leaders in Singapore through proven systems and elite mentorship.
            </p>
            <div className="flex space-x-6">
              {[Instagram, Linkedin, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="text-brand-offwhite/40 hover:text-brand-gold transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-brand-gold uppercase tracking-[0.4em] text-xs font-bold mb-8">
              Navigation
            </h4>
            <ul className="space-y-4 text-brand-offwhite/60 text-sm font-light">
              {['Home', 'About Ivan', 'Awards', 'Team', 'Trainings', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`} className="hover:text-brand-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-brand-gold uppercase tracking-[0.4em] text-xs font-bold mb-8">
              Contact
            </h4>
            <ul className="space-y-4 text-brand-offwhite/60 text-sm font-light">
              <li>ivanlam.era@gmail.com</li>
              <li>ERA APAC Centre</li>
              <li>Singapore</li>
            </ul>
            <a
              href="#"
              className="mt-8 bg-brand-gold text-brand-navy px-6 py-3 text-xs font-black uppercase tracking-widest inline-flex items-center group"
            >
              WhatsApp Ivan
              <MessageCircle size={14} className="ml-2 group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-gold/10 flex flex-col md:flex-row justify-between items-center text-[10px] text-brand-offwhite/30 uppercase tracking-[0.3em]">
          <p>© 2024 Ivan Lam Advisory. All Rights Reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-gold">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
