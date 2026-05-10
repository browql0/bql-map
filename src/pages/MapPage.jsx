import { useEffect, useCallback, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation, Locate, Filter, X, ZoomIn, ZoomOut, MapPin, Star } from 'lucide-react';
import useStore from '../context/useStore';
import { locations } from '../data/locations';
import { cities } from '../data/cities';
import { categories, getCategoryById } from '../data/categories';
import { t } from '../utils/translations';
import { openGoogleMaps } from '../utils/helpers';

import { renderToString } from 'react-dom/server';

// Fix Leaflet icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const createCustomIcon = (cat, isSelected = false) => {
  const size = isSelected ? 48 : 40;
  const IconComponent = cat.icon;
  const iconHtml = renderToString(<IconComponent size={size * 0.4} color="white" />);

  const html = `
    <div style="
      width:${size}px;height:${size}px;
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      background:${cat.color};
      border:3px solid white;
      box-shadow: 0 8px 16px rgba(0,0,0,0.15);
      display:flex;align-items:center;justify-content:center;
      ${isSelected ? 'box-shadow:0 0 0 4px ' + cat.color + '30, 0 12px 24px rgba(0,0,0,0.2); z-index: 1000;' : ''}
    ">
      <div style="transform:rotate(45deg);display:flex;">${iconHtml}</div>
    </div>`;
  return L.divIcon({ html, className: '', iconSize: [size, size], iconAnchor: [size / 2, size] });
};

function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => { map.setView(center, zoom, { animate: true }); }, [center, zoom]);
  return null;
}

function ZoomButtons() {
  const map = useMap();
  return (
    <div className="absolute bottom-28 right-4 md:right-8 z-[1000] flex flex-col gap-2">
      <button onClick={() => map.zoomIn()} className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-sand-800 hover:text-terracotta transition-colors shadow-float border border-sand-100">
        <ZoomIn size={20} />
      </button>
      <button onClick={() => map.zoomOut()} className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-sand-800 hover:text-terracotta transition-colors shadow-float border border-sand-100">
        <ZoomOut size={20} />
      </button>
    </div>
  );
}

export default function MapPage() {
  const { language, mapCenter, mapZoom, setMapCenter, setMapZoom, userLocation, setUserLocation, selectedLocation, setSelectedLocation, addRecentlyViewed, selectedCity, setSelectedCity, selectedCategory, setSelectedCategory } = useStore();
  const [filterOpen, setFilterOpen] = useState(false);
  const [locating, setLocating] = useState(false);

  const filtered = locations.filter(l => {
    if (selectedCity !== 'all' && l.city !== selectedCity) return false;
    if (selectedCategory !== 'all' && l.category !== selectedCategory) return false;
    return true;
  });

  const detectLocation = useCallback(() => {
    setLocating(true);
    navigator.geolocation?.getCurrentPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLocation(loc);
        setMapCenter([loc.lat, loc.lng]);
        setMapZoom(14);
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 10000 }
    );
  }, []);

  // Use a light map tile for the Mediterranean aesthetic
  const tileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

  return (
    <div className="h-screen relative overflow-hidden pt-20" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Map */}
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        style={{ height: '100%', width: '100%', background: '#F9F6F0' }}
        zoomControl={false}
      >
        <TileLayer
          url={tileUrl}
          attribution='&copy; <a href="https://carto.com">CARTO</a>'
        />
        <MapController center={mapCenter} zoom={mapZoom} />

        {/* User location */}
        {userLocation && (
          <>
            <Circle center={[userLocation.lat, userLocation.lng]} radius={500} color="#C05E44" fillColor="#C05E44" fillOpacity={0.15} weight={2} />
            <Marker
              position={[userLocation.lat, userLocation.lng]}
              icon={L.divIcon({
                html: `<div style="width:20px;height:20px;border-radius:50%;background:#C05E44;border:3px solid white;box-shadow:0 0 0 6px rgba(192,94,68,0.2), 0 4px 15px rgba(192,94,68,0.4);"></div>`,
                className: '',
                iconSize: [20, 20],
                iconAnchor: [10, 10],
              })}
            >
              <Popup>
                <div className="font-bold text-sand-900 text-center py-1">You are here</div>
              </Popup>
            </Marker>
          </>
        )}

        {/* Location markers */}
        {filtered.map(loc => {
          const cat = getCategoryById(loc.category);
          const isSelected = selectedLocation?.id === loc.id;
          return (
            <Marker
              key={loc.id}
              position={loc.coordinates}
              icon={createCustomIcon(cat, isSelected)}
              eventHandlers={{
                click: () => {
                  setSelectedLocation(loc);
                  addRecentlyViewed(loc);
                  setMapCenter(loc.coordinates);
                  setMapZoom(15);
                },
              }}
            >
            </Marker>
          );
        })}

        <ZoomButtons />
      </MapContainer>

      {/* Top Controls Bar */}
      <div className="absolute top-24 left-0 right-0 z-[1000] px-4 md:px-8">
        <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-md rounded-full p-2 flex items-center gap-2 shadow-float border border-sand-100">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide flex-1 pl-2">
            {cities.slice(0, 6).map(city => (
              <button
                key={city.id}
                onClick={() => { setSelectedCity(city.id === selectedCity ? 'all' : city.id); setMapCenter(city.coordinates); setMapZoom(12); }}
                className={`flex-shrink-0 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-sm ${
                  selectedCity === city.id 
                    ? 'bg-sand-900 text-white' 
                    : 'bg-white text-sand-800 hover:text-terracotta border border-sand-100'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-all shadow-sm ${
              filterOpen ? 'bg-terracotta text-white' : 'bg-white text-sand-800 hover:text-terracotta border border-sand-100'
            }`}
          >
            <Filter size={18} />
          </button>
        </div>

        {/* Filter dropdown */}
        <AnimatePresence>
          {filterOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="max-w-3xl mx-auto bg-white rounded-[2rem] mt-4 p-6 shadow-float border border-sand-100"
            >
              <div className="flex flex-wrap gap-3">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id === selectedCategory ? 'all' : cat.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-sm ${
                      selectedCategory === cat.id 
                        ? 'text-white' 
                        : 'bg-sand-50 text-sand-800 hover:bg-sand-100'
                    }`}
                    style={selectedCategory === cat.id ? { background: cat.color } : {}}
                  >
                    <span className="text-base flex items-center justify-center"><cat.icon size={18} /></span> {cat.label[language]}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* GPS Button */}
      <div className="absolute bottom-28 left-4 md:left-8 z-[1000]">
        <button
          onClick={detectLocation}
          disabled={locating}
          className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-float border border-sand-100 transition-all hover:scale-105 ${
            locating ? 'text-terracotta animate-pulse' : 'text-sand-800 hover:text-terracotta'
          }`}
        >
          <Locate size={24} />
        </button>
      </div>

      {/* Marker count */}
      <div className="absolute top-44 right-4 md:right-8 z-[1000] pointer-events-none">
        <div className="bg-white/90 backdrop-blur-md shadow-sm border border-sand-100 rounded-full px-4 py-2 text-sand-900 font-bold text-xs uppercase tracking-wider">
          {filtered.length} spots
        </div>
      </div>
    </div>
  );
}
