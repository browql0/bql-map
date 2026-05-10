export const calcDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
};

export const calcWalkTime = (distanceKm) => {
  const mins = Math.round((distanceKm / 5) * 60);
  if (mins < 60) return `${mins} min`;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
};

export const openGoogleMaps = (lat, lng, label = 'Destination') => {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=walking`;
  window.open(url, '_blank');
};

export const shareLocation = async (location) => {
  const url = `https://maps.google.com/?q=${location.coordinates[0]},${location.coordinates[1]}`;
  if (navigator.share) {
    await navigator.share({ title: location.name, text: location.description?.en || '', url });
  } else {
    navigator.clipboard.writeText(url);
  }
};

export const formatRating = (r) => Number(r).toFixed(1);

export const slugify = (str) => str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
