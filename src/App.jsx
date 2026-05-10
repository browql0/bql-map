import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LocationModal from './components/LocationModal';
import QRModal from './components/QRModal';
import SearchModal from './components/SearchModal';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import MapPage from './pages/MapPage';
import CitiesPage from './pages/CitiesPage';
import CityPage from './pages/CityPage';

export default function App() {
  const location = useLocation();
  const isMapPage = location.pathname === '/map';

  return (
    <div className="light" style={{ minHeight: '100vh', backgroundColor: 'var(--sand-50)' }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/cities" element={<CitiesPage />} />
        <Route path="/cities/:cityId" element={<CityPage />} />
      </Routes>
      <LocationModal />
      <QRModal />
      <SearchModal />
      {!isMapPage && <Footer />}
    </div>
  );
}
