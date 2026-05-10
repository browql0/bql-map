import { create } from 'zustand';

const useStore = create((set, get) => ({
  // Language
  language: 'en',
  setLanguage: (lang) => set({ language: lang }),

  // Theme
  darkMode: true,
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),

  // Filters
  selectedCity: 'all',
  selectedCategory: 'all',
  searchQuery: '',
  setSelectedCity: (city) => set({ selectedCity: city }),
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
  setSearchQuery: (q) => set({ searchQuery: q }),

  // Favorites
  favorites: [],
  toggleFavorite: (id) => set((s) => ({
    favorites: s.favorites.includes(id)
      ? s.favorites.filter(f => f !== id)
      : [...s.favorites, id],
  })),
  isFavorite: (id) => get().favorites.includes(id),

  // Recently viewed
  recentlyViewed: [],
  addRecentlyViewed: (location) => set((s) => {
    const filtered = s.recentlyViewed.filter(l => l.id !== location.id);
    return { recentlyViewed: [location, ...filtered].slice(0, 10) };
  }),

  // Selected location (for modal)
  selectedLocation: null,
  setSelectedLocation: (loc) => set({ selectedLocation: loc }),

  // User location
  userLocation: null,
  setUserLocation: (loc) => set({ userLocation: loc }),

  // Map state
  mapCenter: [31.7917, -7.0926],
  mapZoom: 6,
  setMapCenter: (center) => set({ mapCenter: center }),
  setMapZoom: (zoom) => set({ mapZoom: zoom }),

  // QR modal
  qrTarget: null,
  setQrTarget: (target) => set({ qrTarget: target }),

  // UI state
  sidebarOpen: false,
  setSidebarOpen: (v) => set({ sidebarOpen: v }),
  searchModalOpen: false,
  setSearchModalOpen: (v) => set({ searchModalOpen: v }),
}));

export default useStore;
