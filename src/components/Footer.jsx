import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone } from 'lucide-react';
import useStore from '../context/useStore';
import { t } from '../utils/translations';

const SocialIcon = ({ type }) => {
  if (type === 'instagram') return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
  );
  if (type === 'twitter') return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
  );
  if (type === 'facebook') return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  );
  return null;
};

export default function Footer() {
  const { language } = useStore();

  return (
    <footer className="bg-sand-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 inline-flex">
              <div className="w-10 h-10 rounded-full bg-terracotta flex items-center justify-center text-white">
                <span className="font-display font-bold text-xl italic">M</span>
              </div>
              <div>
                <span className="font-display font-bold text-2xl tracking-tight">Morocco</span>
                <span className="text-terracotta font-medium text-2xl ml-1">Map</span>
              </div>
            </Link>
            <p className="text-white/60 text-lg leading-relaxed max-w-sm mb-8">
              {t(language, 'footer.tagline')} — explore medinas, deserts, mountains, and coasts with ease.
            </p>
            <div className="flex gap-4">
              {['instagram', 'twitter', 'facebook'].map((type, i) => (
                <button key={i} className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-terracotta hover:text-white hover:border-terracotta transition-all">
                  <SocialIcon type={type} />
                </button>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-terracotta">Explore</h4>
            <ul className="space-y-4">
              {['Marrakech', 'Chefchaouen', 'Fes', 'Casablanca', 'Merzouga', 'Agadir'].map(city => (
                <li key={city}>
                  <Link to={`/cities/${city.toLowerCase()}`} className="text-white/70 hover:text-white font-medium transition-colors flex items-center gap-2 group">
                    <MapPin size={14} className="text-white/30 group-hover:text-terracotta transition-colors" />
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-terracotta">Contact</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3 text-white/70 font-medium">
                <MapPin size={18} className="text-terracotta flex-shrink-0 mt-0.5" />
                Marrakech, Morocco
              </li>
              <li className="flex items-start gap-3 text-white/70 font-medium">
                <Mail size={18} className="text-terracotta flex-shrink-0 mt-0.5" />
                hello@moroccomap.ma
              </li>
              <li className="flex items-start gap-3 text-white/70 font-medium">
                <Phone size={18} className="text-terracotta flex-shrink-0 mt-0.5" />
                +212 600 000 000
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/40 text-sm font-medium">© {new Date().getFullYear()} Morocco Map · {t(language, 'footer.rights')}</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(item => (
              <button key={item} className="text-white/40 hover:text-white text-sm font-medium transition-colors">{item}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
