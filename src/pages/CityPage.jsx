import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, QrCode, Map, Star } from 'lucide-react';
import { getCityById } from '../data/cities';
import { locations } from '../data/locations';
import useStore from '../context/useStore';
import LocationCard from '../components/LocationCard';
import { t } from '../utils/translations';

export default function CityPage() {
  const { cityId } = useParams();
  const city = getCityById(cityId);
  const { language, setQrTarget, setSelectedCity, setMapCenter, setMapZoom } = useStore();

  if (!city) return (
    <div className="min-h-screen pt-32 flex items-center justify-center bg-sand-50">
      <div className="text-center">
        <p className="text-sand-900 text-2xl font-bold mb-4">City not found</p>
        <Link to="/cities" className="text-terracotta hover:underline font-medium">← Back to Cities</Link>
      </div>
    </div>
  );

  const cityLocations = locations.filter(l => l.city === city.id);

  return (
    <div className="min-h-screen pt-24 bg-sand-50" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* ── HERO ─────────────────────────────────── */}
      <div className="relative h-[65vh] overflow-hidden m-4 lg:m-6 rounded-[2.5rem] shadow-soft">
        <div className="absolute inset-0 bg-sand-200" />
        <img
          src={city.image}
          alt={city.name}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          onError={(e) => {
            console.warn(`Missing local image for city: ${city.name} at path ${city.image}`);
            e.target.style.display = 'none'; // Hide broken image, show the sand-200 background
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sand-900/90 via-sand-900/40 to-transparent" />

        <div className="absolute bottom-12 left-6 right-6 lg:left-12 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-5 shadow-sm"
            >
              <MapPin size={14} className="text-terracotta" />
              {city.region}
            </span>
            <h1 className="font-display font-bold text-white mb-2" style={{ fontSize: 'clamp(3.5rem, 8vw, 5.5rem)' }}>
              {city.name}
            </h1>
            <p className="text-white/80 text-lg font-medium tracking-wide uppercase">
              {city.nickname[language]}
            </p>
          </motion.div>
        </div>

        <Link
          to="/cities"
          className="absolute top-8 left-6 lg:left-12 flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-sand-900 transition-colors text-sm font-bold shadow-sm"
        >
          <ArrowLeft size={16} /> All Cities
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 pb-24">
        {/* ── INFO CARDS ───────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 -mt-16 mb-16 relative z-10">
          {[
            { icon: <MapPin size={24} className="text-terracotta" />, label: 'Region', value: city.region },
            { icon: <Calendar size={24} className="text-terracotta" />, label: 'Best Time', value: city.bestTime },
            { icon: <Map size={24} className="text-terracotta" />, label: 'Locations', value: `${cityLocations.length} spots` },
            { icon: <Star size={24} className="text-terracotta fill-terracotta" />, label: 'Avg Rating', value: cityLocations.length ? (cityLocations.reduce((s, l) => s + l.rating, 0) / cityLocations.length).toFixed(1) : 'N/A' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/90 backdrop-blur-xl rounded-[2rem] p-6 text-center shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-white hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-14 h-14 mx-auto bg-sand-50 rounded-2xl flex items-center justify-center mb-4 shadow-sm border border-sand-100">
                {item.icon}
              </div>
              <p className="text-sand-800/60 text-[10px] font-bold uppercase tracking-widest mb-1.5">{item.label}</p>
              <p className="text-sand-900 font-bold text-lg md:text-xl">{item.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Left Col: Description & Actions */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <h2 className="font-display font-bold text-sand-900 text-4xl mb-6">About <span className="text-terracotta italic">{city.name}</span></h2>
              <p className="text-sand-800/80 text-lg leading-relaxed mb-10">
                {city.description[language]}
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/map"
                  onClick={() => { setSelectedCity(city.id); setMapCenter(city.coordinates); setMapZoom(13); }}
                  className="btn-primary flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base"
                >
                  <Map size={18} />
                  Explore on Interactive Map
                </Link>
                <button
                  onClick={() => setQrTarget({ type: 'city', city })}
                  className="btn-secondary flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base bg-white"
                >
                  <QrCode size={18} />
                  Get City QR Map
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Col: Highlights sidebar */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-[2rem] p-8 shadow-soft border border-sand-100"
            >
              <h3 className="font-display font-bold text-sand-900 text-2xl mb-6">
                Highlights
              </h3>
              <ul className="space-y-5">
                {city.highlights.map((h, i) => (
                  <li key={h} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-sand-50 text-terracotta flex items-center justify-center font-bold text-base shadow-sm border border-sand-100">
                      {i + 1}
                    </div>
                    <span className="text-sand-900 font-bold text-lg">{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* ── LOCATIONS GRID ─────────────────────── */}
        <div>
          <div className="mb-10 text-center md:text-left">
            <h2 className="font-display font-bold text-sand-900 text-4xl mb-3">
              Places in <span className="text-terracotta italic">{city.name}</span>
            </h2>
            <p className="text-sand-800/70 text-lg font-medium">Discover the best spots this city has to offer.</p>
          </div>

          {cityLocations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cityLocations.map((loc, i) => (
                <LocationCard key={loc.id} location={loc} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-[2rem] shadow-soft border border-sand-100">
              <div className="w-16 h-16 bg-sand-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={24} className="text-sand-800/20" />
              </div>
              <p className="text-sand-800/60 text-lg font-medium">No locations listed yet for this city.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
