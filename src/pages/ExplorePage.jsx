import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Grid, List, MapPin } from 'lucide-react';
import useStore from '../context/useStore';
import { locations } from '../data/locations';
import { cities } from '../data/cities';
import { categories } from '../data/categories';
import { t } from '../utils/translations';
import LocationCard from '../components/LocationCard';

export default function ExplorePage() {
  const { language, selectedCity, setSelectedCity, selectedCategory, setSelectedCategory } = useStore();
  const [view, setView] = useState('grid');
  const [sortBy, setSortBy] = useState('rating');

  const filtered = useMemo(() => {
    let res = [...locations];
    if (selectedCity !== 'all') res = res.filter(l => l.city === selectedCity);
    if (selectedCategory !== 'all') res = res.filter(l => l.category === selectedCategory);
    if (sortBy === 'rating') res.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'reviews') res.sort((a, b) => b.reviews - a.reviews);
    else if (sortBy === 'trending') res.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0));
    return res;
  }, [selectedCity, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen pt-32 pb-20" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center md:text-left">
          <h1 className="font-display font-bold text-sand-900 mb-4" style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}>
            Explore <span className="text-terracotta italic">Morocco</span>
          </h1>
          <p className="text-sand-800/70 text-xl font-medium">{filtered.length} amazing places to discover</p>
        </motion.div>

        {/* City filter pills */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-4 scrollbar-hide">
          <button
            onClick={() => setSelectedCity('all')}
            className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm flex items-center gap-2 ${
              selectedCity === 'all' 
                ? 'bg-sand-900 text-white shadow-soft' 
                : 'bg-white text-sand-800 border border-sand-200 hover:border-terracotta hover:text-terracotta'
            }`}
          >
            <MapPin size={16} /> All Cities
          </button>
          {cities.map(city => (
            <button
              key={city.id}
              onClick={() => setSelectedCity(city.id)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${
                selectedCity === city.id 
                  ? 'bg-sand-900 text-white shadow-soft' 
                  : 'bg-white text-sand-800 border border-sand-200 hover:border-terracotta hover:text-terracotta'
              }`}
            >
              {city.name}
            </button>
          ))}
        </div>

        {/* Category filter pills */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-10 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm ${
                selectedCategory === cat.id 
                  ? 'text-white shadow-soft font-bold' 
                  : 'bg-white text-sand-800 border border-sand-200 hover:bg-sand-50'
              }`}
              style={selectedCategory === cat.id ? { background: cat.color } : {}}
            >
              <span className="text-base flex items-center justify-center"><cat.icon size={18} /></span>
              <span>{cat.label[language]}</span>
            </button>
          ))}
        </div>

        {/* Sort & View controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 bg-white p-4 rounded-2xl shadow-sm border border-sand-100">
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto scrollbar-hide">
            <SlidersHorizontal size={18} className="text-sand-800/40 flex-shrink-0" />
            <span className="text-sand-800/60 text-sm font-medium mr-2 flex-shrink-0">Sort by:</span>
            {['rating', 'reviews', 'trending'].map(s => (
              <button
                key={s}
                onClick={() => setSortBy(s)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex-shrink-0 ${
                  sortBy === s 
                    ? 'bg-terracotta/10 text-terracotta border border-terracotta/20' 
                    : 'text-sand-800/70 hover:bg-sand-100 hover:text-sand-900'
                }`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
          <div className="flex gap-2 bg-sand-50 p-1 rounded-xl">
            <button 
              onClick={() => setView('grid')} 
              className={`p-2.5 rounded-lg transition-colors ${view === 'grid' ? 'bg-white text-terracotta shadow-sm' : 'text-sand-800/50 hover:text-sand-900'}`}
            >
              <Grid size={18} />
            </button>
            <button 
              onClick={() => setView('list')} 
              className={`p-2.5 rounded-lg transition-colors ${view === 'list' ? 'bg-white text-terracotta shadow-sm' : 'text-sand-800/50 hover:text-sand-900'}`}
            >
              <List size={18} />
            </button>
          </div>
        </div>

        {/* Grid/List */}
        {filtered.length > 0 ? (
          <div className={view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8' : 'flex flex-col gap-4 max-w-4xl mx-auto'}>
            {filtered.map((loc, i) => (
              <LocationCard key={loc.id} location={loc} index={i} compact={view === 'list'} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-sand-100">
            <div className="w-20 h-20 bg-sand-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin size={32} className="text-sand-800/20" />
            </div>
            <h3 className="font-display font-bold text-2xl text-sand-900 mb-2">No places found</h3>
            <p className="text-sand-800/60 text-lg">Try adjusting your filters to find what you're looking for.</p>
            <button 
              onClick={() => { setSelectedCity('all'); setSelectedCategory('all'); }} 
              className="mt-6 px-8 py-3 rounded-full btn-secondary"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
