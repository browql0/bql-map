import { Map, Coffee, Home, Utensils, Umbrella, Landmark, Palette, ShoppingBag, Moon, Camera, Sun, Mountain, Waves } from 'lucide-react';

export const categories = [
  { id: 'all', label: { en: 'All', fr: 'Tous', ar: 'الكل' }, icon: Map, color: '#C05E44' }, // Terracotta
  { id: 'cafe', label: { en: 'Cafés', fr: 'Cafés', ar: 'مقاهي' }, icon: Coffee, color: '#8B5A2B' }, // Warm brown
  { id: 'riad', label: { en: 'Riads', fr: 'Riads', ar: 'رياض' }, icon: Home, color: '#A3462E' }, // Dark terracotta
  { id: 'restaurant', label: { en: 'Restaurants', fr: 'Restaurants', ar: 'مطاعم' }, icon: Utensils, color: '#D97A62' }, // Light terracotta
  { id: 'beach', label: { en: 'Beaches', fr: 'Plages', ar: 'شواطئ' }, icon: Umbrella, color: '#2143D1' }, // Majorelle
  { id: 'monument', label: { en: 'Monuments', fr: 'Monuments', ar: 'معالم' }, icon: Landmark, color: '#4A4238' }, // Sand dark
  { id: 'museum', label: { en: 'Museums', fr: 'Musées', ar: 'متاحف' }, icon: Palette, color: '#6B705C' }, // Olive
  { id: 'souk', label: { en: 'Souks', fr: 'Souks', ar: 'أسواق' }, icon: ShoppingBag, color: '#C05E44' }, 
  { id: 'mosque', label: { en: 'Mosques', fr: 'Mosquées', ar: 'مساجد' }, icon: Moon, color: '#2A251E' }, 
  { id: 'viewpoint', label: { en: 'Viewpoints', fr: 'Panoramas', ar: 'مناظر' }, icon: Camera, color: '#4261E3' }, 
  { id: 'desert', label: { en: 'Desert', fr: 'Désert', ar: 'صحراء' }, icon: Sun, color: '#D4A853' }, 
  { id: 'mountain', label: { en: 'Mountains', fr: 'Montagnes', ar: 'جبال' }, icon: Mountain, color: '#6B705C' }, 
  { id: 'surf', label: { en: 'Surf Spots', fr: 'Surf', ar: 'تصفح' }, icon: Waves, color: '#2143D1' }, 
];

export const getCategoryById = (id) => categories.find(c => c.id === id) || categories[0];
