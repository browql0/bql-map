import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Clock, Navigation, QrCode, Share2, Heart, MapPin } from 'lucide-react';
import useStore from '../context/useStore';
import { getCategoryById } from '../data/categories';
import { openGoogleMaps, shareLocation, calcDistance, calcWalkTime } from '../utils/helpers';
import { t } from '../utils/translations';

export default function LocationModal() {
  const { selectedLocation, setSelectedLocation, language, toggleFavorite, isFavorite, setQrTarget, userLocation } = useStore();
  const loc = selectedLocation;
  const overlayRef = useRef();

  useEffect(() => {
    if (loc) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [loc]);

  if (!loc) return null;

  const cat = getCategoryById(loc.category);
  const fav = isFavorite(loc.id);
  const distance = userLocation
    ? calcDistance(userLocation.lat, userLocation.lng, loc.coordinates[0], loc.coordinates[1])
    : null;

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        ref={overlayRef}
        onClick={(e) => e.target === overlayRef.current && setSelectedLocation(null)}
        className="fixed inset-0 z-[2000] bg-sand-900/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
      >
        <motion.div
          key="modal"
          initial={{ y: 100, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 100, opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-white w-full md:max-w-xl max-h-[92vh] md:max-h-[85vh] rounded-t-[2rem] md:rounded-[2rem] overflow-hidden flex flex-col shadow-float border border-sand-100"
        >
          {/* Image Header */}
          <div className="relative h-72 flex-shrink-0 bg-sand-100">
            <div className="absolute inset-0 bg-sand-200" />
            <img
              src={loc.image}
              alt={loc.name}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sand-900/90 via-sand-900/30 to-transparent" />

            <button
              onClick={() => setSelectedLocation(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors"
            >
              <X size={20} />
            </button>

            <button
              onClick={() => toggleFavorite(loc.id)}
              className="absolute top-4 right-16 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center transition-all hover:scale-110"
            >
              <Heart size={18} className={fav ? 'fill-terracotta text-terracotta' : 'text-white'} />
            </button>

            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white text-sand-900 shadow-sm flex items-center gap-1.5">
                  <span style={{ color: cat.color }} className="flex items-center justify-center"><cat.icon size={16} /></span> {cat.label[language]}
                </span>
                {loc.trending && <span className="px-3 py-1 rounded-full text-xs font-bold bg-terracotta text-white shadow-sm">🔥 Trending</span>}
              </div>
              <h2 className="font-display font-bold text-white text-3xl md:text-4xl mb-2">{loc.name}</h2>
              <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm font-medium">
                <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg">
                  <Star size={14} className="text-terracotta fill-terracotta" />
                  <span className="font-bold">{loc.rating}</span>
                  <span className="text-white/60 text-xs">({loc.reviews?.toLocaleString()} {t(language, 'location.reviews')})</span>
                </div>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-terracotta" /> {loc.city?.charAt(0).toUpperCase() + loc.city?.slice(1)}
                </span>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-sand-50">
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: <Clock size={20} className="text-terracotta" />, label: t(language, 'location.hours'), value: loc.hours },
                { icon: <Navigation size={20} className="text-terracotta" />, label: t(language, 'location.walkTime'), value: distance ? calcWalkTime(distance) : loc.walkTime },
                { icon: <span className="text-terracotta text-xl font-bold">$$</span>, label: 'Price', value: loc.price || 'Free' },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 text-center shadow-sm border border-sand-100 flex flex-col items-center justify-center">
                  <div className="flex justify-center mb-2">{item.icon}</div>
                  <p className="text-sand-800/50 text-xs font-bold uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-sand-900 font-bold text-sm leading-tight">{item.value}</p>
                </div>
              ))}
            </div>

            {distance && (
              <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-sand-100">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                  <Navigation size={20} className="text-terracotta" />
                </div>
                <div>
                  <p className="text-sand-800/60 text-xs font-bold uppercase tracking-wider mb-1">{t(language, 'navigation.distance')}</p>
                  <p className="text-sand-900 font-bold">{distance} km away · {calcWalkTime(distance)} walk</p>
                </div>
              </div>
            )}

            {/* Description */}
            <div>
              <h3 className="font-display font-bold text-2xl text-sand-900 mb-3 flex items-center gap-2">
                About this place
              </h3>
              <p className="text-sand-800/80 text-base leading-relaxed bg-white p-5 rounded-2xl border border-sand-100 shadow-sm">
                {typeof loc.description === 'object' ? loc.description[language] : loc.description}
                <br/><br/>
                <span className="italic text-sm text-sand-800/60">
                  Note: A must-visit spot when exploring {loc.city.charAt(0).toUpperCase() + loc.city.slice(1)}. We recommend arriving early to avoid crowds.
                </span>
              </p>
            </div>

            {/* Simulated Additional Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-sand-100 shadow-sm">
                <h4 className="font-bold text-sand-900 mb-3 text-sm uppercase tracking-wider">Visitor Info</h4>
                <ul className="space-y-3 text-sm text-sand-800/80">
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta mt-0.5">•</span> Allow 1-2 hours for visit
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta mt-0.5">•</span> Photography allowed
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta mt-0.5">•</span> Family & kid friendly
                  </li>
                </ul>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-sand-100 shadow-sm">
                <h4 className="font-bold text-sand-900 mb-3 text-sm uppercase tracking-wider">Contact</h4>
                <ul className="space-y-3 text-sm text-sand-800/80">
                  <li className="flex items-center gap-2">
                    <span className="font-semibold text-sand-900">Phone:</span> +212 5XX XX XX XX
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="font-semibold text-sand-900">Web:</span> www.visitmorocco.com
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="font-semibold text-sand-900">Loc:</span> Central {loc.city}
                  </li>
                </ul>
              </div>
            </div>

            {/* Tags */}
            {loc.tags && (
              <div>
                <h4 className="font-bold text-sand-900 mb-3 text-sm uppercase tracking-wider">Categories</h4>
                <div className="flex flex-wrap gap-2">
                  {loc.tags.map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-xl bg-white border border-sand-200 text-sand-800 text-xs font-bold uppercase tracking-wide shadow-sm hover:border-terracotta transition-colors cursor-default">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Coordinates */}
            <div className="flex items-center gap-2 text-sand-800/40 text-xs font-medium pb-2 justify-center pt-4 border-t border-sand-100">
              <MapPin size={12} />
              <span>{loc.coordinates[0].toFixed(5)}°N, {Math.abs(loc.coordinates[1]).toFixed(5)}°W</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-5 bg-white border-t border-sand-100 flex gap-3 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
            <button
              onClick={() => openGoogleMaps(loc.coordinates[0], loc.coordinates[1], loc.name)}
              className="flex-1 btn-primary flex items-center justify-center gap-2 py-4 rounded-xl text-base"
            >
              <Navigation size={18} />
              {t(language, 'location.navigate')}
            </button>
            <button
              onClick={() => setQrTarget({ type: 'spot', location: loc })}
              className="w-14 h-14 rounded-xl btn-secondary flex items-center justify-center text-terracotta"
            >
              <QrCode size={22} />
            </button>
            <button
              onClick={() => shareLocation(loc)}
              className="w-14 h-14 rounded-xl btn-secondary flex items-center justify-center text-terracotta"
            >
              <Share2 size={22} />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
