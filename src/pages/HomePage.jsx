import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Compass, Map, QrCode, Navigation, Star, ArrowRight, MapPin, MapIcon, Navigation2, ScanLine, Sparkles } from 'lucide-react';
import useStore from '../context/useStore';
import { locations } from '../data/locations';
import { cities } from '../data/cities';
import { t } from '../utils/translations';
import LocationCard from '../components/LocationCard';

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="elevated-card p-8 hover-lift"
  >
    <div className="w-14 h-14 rounded-full bg-sand-100 flex items-center justify-center mb-6 text-2xl text-terracotta">
      <Icon size={24} />
    </div>
    <h3 className="font-display font-bold text-xl mb-3 text-sand-900">{title}</h3>
    <p className="text-sand-800/70 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

export default function HomePage() {
  const { language, setSearchModalOpen } = useStore();
  const trending = locations.filter(l => l.trending).slice(0, 3);

  return (
    <div className="min-h-screen" dir={language === 'ar' ? 'rtl' : 'ltr'}>

      {/* ── HERO ─────────────────────────────────── */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <div className="z-10 text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-terracotta/10 text-terracotta text-sm font-semibold mb-6">
                🇲🇦 Premium Morocco Tourism Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="font-display font-bold text-sand-900 leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}
            >
              Discover the <br/><span className="text-terracotta italic">magic</span> of Morocco
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg text-sand-800/80 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Explore ancient medinas, vibrant souks, golden deserts, and breathtaking coastal landscapes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => setSearchModalOpen(true)}
                className="btn-primary flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg"
              >
                <Compass size={20} />
                {t(language, 'hero.cta')}
              </button>
              <Link
                to="/map"
                className="btn-secondary flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg"
              >
                <Map size={20} />
                {t(language, 'hero.mapCta')}
              </Link>
            </motion.div>
            
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex flex-wrap justify-center lg:justify-start gap-8 mt-12 pt-10 border-t border-sand-200"
            >
              {[
                { num: '12+', label: 'Cities' },
                { num: '38+', label: 'Locations' },
                { num: '100K+', label: 'Tourists Helped' },
              ].map((s, i) => (
                <div key={i} className="text-center lg:text-left">
                  <p className="font-display font-bold text-3xl text-sand-900 mb-1">{s.num}</p>
                  <p className="text-sm text-sand-800/60 font-medium">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Image - Arched */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hidden lg:block relative z-10"
          >
            <div className="relative w-full aspect-[4/5] rounded-arch overflow-hidden shadow-float ml-auto max-w-md">
              <img 
                src="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80" 
                alt="Chefchaouen" 
                className="w-full h-full object-cover"
              />
              {/* Soft overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-sand-900/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md rounded-2xl p-4 flex items-center gap-4 shadow-soft">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1553697388-94e804e2f0f6?w=200&q=80" alt="Fes" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-display font-bold text-sand-900 leading-tight">Fes Medina</p>
                  <div className="flex items-center gap-1 mt-1 text-xs font-medium text-terracotta">
                    <MapPin size={12} /> Exploring now
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-sand-200/50 -z-10" />
            <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-terracotta/5 -z-10" />
          </motion.div>

        </div>
      </section>

      {/* ── CITIES ───────────────────────────────── */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display font-bold text-sand-900 mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
              Explore Iconic <span className="text-terracotta italic">Cities</span>
            </h2>
            <p className="text-sand-800/70 text-lg">From imperial capitals to blue mountain towns</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {cities.slice(0, 4).map((city, i) => (
              <motion.div
                key={city.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/cities/${city.id}`} className="block group">
                  <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden shadow-soft hover-lift bg-sand-200">
                    <img
                      src={city.image}
                      alt={city.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sand-900/90 via-sand-900/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-center transform group-hover:-translate-y-2 transition-transform duration-500">
                      <p className="text-white font-display font-bold text-2xl mb-1">{city.name}</p>
                      <p className="text-white/90 text-xs uppercase tracking-wider font-bold">{city.nickname[language]}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/cities"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full btn-secondary"
            >
              View All 12 Cities <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TRENDING ─────────────────────────────── */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div>
            <h2 className="font-display font-bold text-sand-900 mb-3" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
              Trending <span className="text-terracotta italic">Experiences</span>
            </h2>
            <p className="text-sand-800/70 text-lg">Most visited and loved spots across Morocco</p>
          </div>
          <Link to="/explore" className="flex items-center gap-2 font-semibold text-terracotta hover:text-terracotta-dark transition-colors">
            Explore All <ArrowRight size={16} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trending.map((loc, i) => (
            <LocationCard key={loc.id} location={loc} index={i} />
          ))}
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────── */}
      <section className="py-24 px-4 bg-sand-100">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display font-bold text-sand-900 mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
              Why Choose <span className="text-terracotta italic">Morocco Map?</span>
            </h2>
            <p className="text-sand-800/70 text-lg">Everything you need for an unforgettable journey</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard icon="🗺️" title="Interactive Maps" desc="Explore Morocco with real-time interactive maps and clusters for every city." delay={0} />
            <FeatureCard icon="🧭" title="Live Navigation" desc="Get walking directions to any location with real-time GPS integration." delay={0.1} />
            <FeatureCard icon="📱" title="QR Walking Maps" desc="Scan QR codes to instantly load live navigation maps for any landmark." delay={0.2} />
            <FeatureCard icon="✨" title="Curated Picks" desc="Hand-picked cafés, riads, monuments, beaches and hidden gems." delay={0.3} />
          </div>
        </div>
      </section>

      {/* ── QR SECTION ───────────────────────────── */}
      <section className="py-24 px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[3rem] p-10 md:p-16 text-center shadow-float border border-sand-100 relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-terracotta/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-majorelle/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <div className="w-20 h-20 rounded-2xl bg-sand-50 flex items-center justify-center mx-auto mb-8 text-terracotta shadow-sm border border-sand-100">
              <QrCode size={32} />
            </div>
            <h2 className="font-display font-bold text-sand-900 mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              Scan for Your <span className="text-terracotta italic">Live Map</span>
            </h2>
            <p className="text-lg text-sand-800/70 max-w-xl mx-auto mb-10">
              Each location generates a unique QR code. Scan it to instantly open live navigation — no app download needed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/explore"
                className="btn-primary flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg"
              >
                <QrCode size={20} />
                Generate QR Code
              </Link>
              <Link
                to="/map"
                className="btn-secondary flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg bg-white"
              >
                <Navigation size={20} />
                Open Live Map
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
