import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useStore from '../context/useStore';
import { locations } from '../data/locations';
import { cities } from '../data/cities';
import { t } from '../utils/translations';

export default function SearchModal() {
  const { searchModalOpen, setSearchModalOpen, language, setSelectedLocation, addRecentlyViewed } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    if (searchModalOpen) setTimeout(() => inputRef.current?.focus(), 100);
    else setQuery('');
  }, [searchModalOpen]);

  const filteredLocations = query.length > 1
    ? locations.filter(l =>
        l.name.toLowerCase().includes(query.toLowerCase()) ||
        l.city.toLowerCase().includes(query.toLowerCase()) ||
        l.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  const filteredCities = query.length > 1
    ? cities.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).slice(0, 3)
    : [];

  const handleSelectLocation = (loc) => {
    setSelectedLocation(loc);
    addRecentlyViewed(loc);
    setSearchModalOpen(false);
    navigate('/map');
  };

  const handleSelectCity = (city) => {
    setSearchModalOpen(false);
    navigate(`/cities/${city.id}`);
  };

  if (!searchModalOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => e.target === e.currentTarget && setSearchModalOpen(false)}
        className="fixed inset-0 z-[250] bg-sand-900/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      >
        <motion.div
          initial={{ y: -30, opacity: 0, scale: 0.97 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -30, opacity: 0 }}
          className="bg-white rounded-[2rem] w-full max-w-xl overflow-hidden shadow-float border border-sand-100"
        >
          {/* Search Input */}
          <div className="flex items-center gap-4 p-6 border-b border-sand-100 bg-sand-50/50">
            <Search size={22} className="text-terracotta flex-shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={t(language, 'search.placeholder')}
              className="flex-1 bg-transparent text-sand-900 placeholder-sand-800/40 text-lg outline-none font-medium"
            />
            <button onClick={() => setSearchModalOpen(false)} className="text-sand-800/50 hover:text-terracotta transition-colors bg-white p-2 rounded-full shadow-sm">
              <X size={20} />
            </button>
          </div>

          {/* Results */}
          <div className="max-h-[60vh] overflow-y-auto p-4">
            {query.length <= 1 && (
              <div className="py-12 text-center">
                <div className="w-16 h-16 bg-sand-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={24} className="text-sand-800/20" />
                </div>
                <p className="text-sand-800/50 font-medium">Type to search cities, places, experiences...</p>
              </div>
            )}

            {filteredCities.length > 0 && (
              <div className="mb-4">
                <p className="text-terracotta text-xs font-bold uppercase tracking-widest px-4 py-2">Cities</p>
                {filteredCities.map(city => (
                  <button
                    key={city.id}
                    onClick={() => handleSelectCity(city)}
                    className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-sand-50 transition-colors text-left group"
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                      <img src={city.image} alt={city.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <p className="text-sand-900 font-bold text-base">{city.name}</p>
                      <p className="text-sand-800/60 text-xs font-medium">{city.region}</p>
                    </div>
                    <MapPin size={16} className="text-terracotta/40 ml-auto group-hover:text-terracotta transition-colors" />
                  </button>
                ))}
              </div>
            )}

            {filteredLocations.length > 0 && (
              <div>
                <p className="text-terracotta text-xs font-bold uppercase tracking-widest px-4 py-2">Places</p>
                {filteredLocations.map(loc => (
                  <button
                    key={loc.id}
                    onClick={() => handleSelectLocation(loc)}
                    className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-sand-50 transition-colors text-left group"
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                      <img src={loc.image} alt={loc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sand-900 font-bold text-base truncate">{loc.name}</p>
                      <p className="text-sand-800/60 text-xs font-medium capitalize">{loc.category} · {loc.city}</p>
                    </div>
                    <div className="bg-sand-100 text-terracotta text-xs font-bold px-2 py-1 rounded-lg">{loc.rating}★</div>
                  </button>
                ))}
              </div>
            )}

            {query.length > 1 && filteredLocations.length === 0 && filteredCities.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-sand-800/50 font-medium text-lg">No results found for "{query}"</p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
