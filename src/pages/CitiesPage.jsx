import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, QrCode, ArrowRight, Star } from 'lucide-react';
import useStore from '../context/useStore';
import { cities } from '../data/cities';
import { locations } from '../data/locations';
import { t } from '../utils/translations';

export default function CitiesPage() {
  const { language, setQrTarget } = useStore();

  return (
    <div className="min-h-screen pt-32 pb-20 bg-sand-50" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="font-display font-bold text-sand-900 mb-4" style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}>
            Morocco's <span className="text-terracotta italic">12 Cities</span>
          </h1>
          <p className="text-sand-800/70 text-xl font-medium max-w-2xl mx-auto">
            From imperial medinas to Saharan villages — every city tells a different story
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cities.map((city, i) => {
            const cityLocs = locations.filter(l => l.city === city.id);
            const avgRating = cityLocs.length
              ? (cityLocs.reduce((s, l) => s + l.rating, 0) / cityLocs.length).toFixed(1)
              : 'N/A';

            return (
              <motion.div
                key={city.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="elevated-card overflow-hidden hover-lift group bg-white"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden m-2 rounded-[1.25rem]">
                  <div className="absolute inset-0 bg-sand-200" />
                  <img
                    src={city.image}
                    alt={city.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sand-900/90 via-sand-900/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* QR button */}
                  <button
                    onClick={() => setQrTarget({ type: 'city', city })}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-terracotta transition-colors shadow-sm"
                  >
                    <QrCode size={18} />
                  </button>

                  <div className="absolute bottom-5 left-5 right-5">
                    <h2 className="text-white font-display font-bold text-3xl mb-1">{city.name}</h2>
                    <p className="text-white/80 text-xs font-bold uppercase tracking-wider">{city.nickname[language]}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-sand-800/70 text-sm leading-relaxed mb-6 line-clamp-2">
                    {city.description[language]}
                  </p>

                  {/* Stats row */}
                  <div className="flex items-center gap-4 mb-6 text-xs font-bold text-sand-800/50 uppercase tracking-wide">
                    <span className="flex items-center gap-1.5"><MapPin size={14} className="text-terracotta" />{city.region}</span>
                    <span className="flex items-center gap-1.5"><Calendar size={14} className="text-terracotta" />{city.bestTime}</span>
                    <span className="flex items-center gap-1.5"><Star size={14} className="text-terracotta fill-terracotta" />{avgRating}</span>
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {city.highlights.map(h => (
                      <span key={h} className="px-3 py-1.5 rounded-xl bg-sand-50 border border-sand-100 text-sand-800 text-xs font-semibold">
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex gap-3">
                    <Link
                      to={`/cities/${city.id}`}
                      className="flex-1 btn-primary py-3.5 rounded-xl text-center text-sm"
                    >
                      Explore City
                    </Link>
                    <span className="px-5 py-3.5 rounded-xl bg-sand-50 border border-sand-100 text-sand-900 text-xs font-bold flex items-center gap-1.5">
                      {cityLocs.length} spots
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
