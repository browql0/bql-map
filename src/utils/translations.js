export const translations = {
  en: {
    nav: { home: 'Home', explore: 'Explore', map: 'Map', cities: 'Cities' },
    hero: { title: 'Discover Morocco', subtitle: 'Explore ancient medinas, golden deserts, and breathtaking landscapes', cta: 'Start Exploring', mapCta: 'View Map' },
    search: { placeholder: 'Search cities, places, experiences...', label: 'Search Morocco' },
    filters: { allCities: 'All Cities', allCategories: 'All Categories', trending: 'Trending', favorites: 'Favorites', recent: 'Recently Viewed' },
    location: { navigate: 'Navigate', share: 'Share', qrCode: 'QR Code', addFavorite: 'Save', hours: 'Hours', walkTime: 'Walk Time', rating: 'Rating', reviews: 'reviews' },
    navigation: { detectLocation: 'Detect My Location', openMaps: 'Open in Google Maps', distance: 'Distance', eta: 'Walking ETA' },
    qr: { title: 'QR Walking Map', subtitle: 'Scan to get live navigation', download: 'Download QR', city: 'City Map', tour: 'Walking Tour', spot: 'This Spot' },
    discovery: { trending: 'Trending Now', recommended: 'Recommended', nearby: 'Nearby', recent: 'Recently Viewed', saved: 'Saved Places' },
    footer: { tagline: 'Your premium Morocco travel companion', rights: 'All rights reserved' },
  },
  fr: {
    nav: { home: 'Accueil', explore: 'Explorer', map: 'Carte', cities: 'Villes' },
    hero: { title: 'Découvrez le Maroc', subtitle: 'Explorez les médinas anciennes, déserts dorés et paysages à couper le souffle', cta: 'Commencer', mapCta: 'Voir la carte' },
    search: { placeholder: 'Rechercher villes, lieux, expériences...', label: 'Rechercher au Maroc' },
    filters: { allCities: 'Toutes les villes', allCategories: 'Toutes catégories', trending: 'Tendances', favorites: 'Favoris', recent: 'Récents' },
    location: { navigate: 'Naviguer', share: 'Partager', qrCode: 'QR Code', addFavorite: 'Sauvegarder', hours: 'Horaires', walkTime: 'Marche', rating: 'Note', reviews: 'avis' },
    navigation: { detectLocation: 'Détecter ma position', openMaps: 'Ouvrir dans Google Maps', distance: 'Distance', eta: 'Temps à pied' },
    qr: { title: 'Carte QR de marche', subtitle: 'Scannez pour la navigation en direct', download: 'Télécharger QR', city: 'Carte ville', tour: 'Visite à pied', spot: 'Ce lieu' },
    discovery: { trending: 'Tendances', recommended: 'Recommandé', nearby: 'À proximité', recent: 'Récemment vus', saved: 'Lieux sauvegardés' },
    footer: { tagline: 'Votre guide premium du Maroc', rights: 'Tous droits réservés' },
  },
  ar: {
    nav: { home: 'الرئيسية', explore: 'استكشف', map: 'الخريطة', cities: 'المدن' },
    hero: { title: 'اكتشف المغرب', subtitle: 'استكشف المدن العتيقة والصحاري الذهبية والمناظر الخلابة', cta: 'ابدأ الاستكشاف', mapCta: 'عرض الخريطة' },
    search: { placeholder: 'ابحث عن مدن وأماكن وتجارب...', label: 'البحث في المغرب' },
    filters: { allCities: 'كل المدن', allCategories: 'كل الفئات', trending: 'الأكثر رواجاً', favorites: 'المفضلة', recent: 'شوهد مؤخراً' },
    location: { navigate: 'التنقل', share: 'مشاركة', qrCode: 'رمز QR', addFavorite: 'حفظ', hours: 'مواعيد', walkTime: 'وقت المشي', rating: 'تقييم', reviews: 'تقييمات' },
    navigation: { detectLocation: 'تحديد موقعي', openMaps: 'فتح في خرائط Google', distance: 'المسافة', eta: 'وقت المشي' },
    qr: { title: 'خريطة QR للمشي', subtitle: 'امسح للحصول على الملاحة المباشرة', download: 'تحميل QR', city: 'خريطة المدينة', tour: 'جولة مشي', spot: 'هذا المكان' },
    discovery: { trending: 'الأكثر رواجاً', recommended: 'موصى به', nearby: 'قريب منك', recent: 'شوهد مؤخراً', saved: 'الأماكن المحفوظة' },
    footer: { tagline: 'رفيقك السياحي المميز في المغرب', rights: 'جميع الحقوق محفوظة' },
  },
};

export const t = (lang, key) => {
  const keys = key.split('.');
  let val = translations[lang] || translations.en;
  for (const k of keys) val = val?.[k];
  return val || key;
};
