import { motion } from 'framer-motion';
import { Heart, Star, Clock, Navigation, QrCode, Share2, MapPin } from 'lucide-react';
import useStore from '../context/useStore';
import { getCategoryById } from '../data/categories';
import { openGoogleMaps, shareLocation, calcDistance } from '../utils/helpers';
import { t } from '../utils/translations';

export default function LocationCard({ location, index = 0, compact = false }) {
  const { language, toggleFavorite, isFavorite, setSelectedLocation, addRecentlyViewed, userLocation, setQrTarget } = useStore();
  const cat = getCategoryById(location.category);
  const fav = isFavorite(location.id);

  const distance = userLocation
    ? calcDistance(userLocation.lat, userLocation.lng, location.coordinates[0], location.coordinates[1])
    : null;

  const handleOpen = () => {
    setSelectedLocation(location);
    addRecentlyViewed(location);
  };

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="elevated-card overflow-hidden cursor-pointer hover-lift group flex"
        onClick={handleOpen}
      >
        <div className="relative w-32 flex-shrink-0">
          <div className="absolute inset-0 bg-sand-100" />
          <img
            src={location.image}
            alt={location.name}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="p-4 flex-1">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold text-sand-900 truncate">{location.name}</h3>
            <div className="flex items-center gap-1 bg-sand-50 px-2 py-0.5 rounded-md">
              <Star size={10} className="text-terracotta fill-terracotta" />
              <span className="text-xs font-bold text-sand-900">{location.rating}</span>
            </div>
          </div>
          <p className="text-xs text-sand-800/60 flex items-center gap-1 mb-2 capitalize">
            <MapPin size={10} /> {location.city}
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      className="elevated-card overflow-hidden cursor-pointer hover-lift group flex flex-col"
    >
      {/* Image */}
      <div className="relative h-56 m-2 rounded-2xl overflow-hidden" onClick={handleOpen}>
        <div className="absolute inset-0 bg-sand-200" />
        <img
          src={location.image}
          alt={location.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sand-900/60 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/90 text-sand-900 backdrop-blur-sm shadow-sm flex items-center gap-1.5">
            <span style={{ color: cat.color }} className="flex items-center justify-center"><cat.icon size={14} /></span> {cat.label[language]}
          </span>
          {location.trending && (
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-terracotta text-white shadow-sm flex items-center gap-1">
              🔥 Trending
            </span>
          )}
        </div>

        {/* Favorite button */}
        <button
          onClick={e => { e.stopPropagation(); toggleFavorite(location.id); }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm shadow-sm flex items-center justify-center transition-transform hover:scale-110"
        >
          <Heart size={16} className={fav ? 'fill-terracotta text-terracotta' : 'text-sand-800'} />
        </button>

        {/* Bottom image overlay stats */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
          <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-2.5 py-1.5 rounded-xl shadow-sm">
            <Star size={12} className="text-terracotta fill-terracotta" />
            <span className="font-bold text-sm text-sand-900">{location.rating}</span>
            <span className="text-xs text-sand-800/60">({(location.reviews || 0).toLocaleString()})</span>
          </div>
          
          {distance && (
            <div className="bg-white/90 backdrop-blur-sm px-2.5 py-1.5 rounded-xl shadow-sm">
              <span className="text-sand-900 font-semibold text-xs">{distance} km</span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 pt-3 flex-1 flex flex-col" onClick={handleOpen}>
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-display font-bold text-xl text-sand-900 leading-tight">{location.name}</h3>
        </div>
        <p className="text-sm text-sand-800/70 leading-relaxed line-clamp-2 mb-4 flex-1">
          {typeof location.description === 'object' ? location.description[language] : location.description}
        </p>
        
        <div className="flex items-center gap-4 text-xs font-medium text-sand-800/60 bg-sand-50 p-2.5 rounded-xl mb-4">
          <span className="flex items-center gap-1.5"><Clock size={14} className="text-terracotta" /> {location.hours}</span>
          {location.price && <span className="text-sand-900 bg-white px-2 py-0.5 rounded-md shadow-sm border border-sand-100">{location.price}</span>}
        </div>
        
        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={e => { e.stopPropagation(); openGoogleMaps(location.coordinates[0], location.coordinates[1], location.name); }}
            className="flex-1 btn-primary flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm"
          >
            <Navigation size={16} />
            {t(language, 'location.navigate')}
          </button>
          <button
            onClick={e => { e.stopPropagation(); setQrTarget({ type: 'spot', location }); }}
            className="w-11 h-11 rounded-xl btn-secondary flex items-center justify-center"
          >
            <QrCode size={18} />
          </button>
          <button
            onClick={e => { e.stopPropagation(); shareLocation(location); }}
            className="w-11 h-11 rounded-xl btn-secondary flex items-center justify-center"
          >
            <Share2 size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
