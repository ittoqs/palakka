import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Sejarah from './pages/profil/Sejarah';
import VisiMisi from './pages/profil/VisiMisi';
import Pemerintahan from './pages/profil/Pemerintahan';
import Infrastruktur from './pages/profil/Infrastruktur';
import Lokasi from './pages/profil/Lokasi';
import Infografis from './pages/Infografis';
import Potensi from './pages/Potensi';
import Sinergi from './pages/Sinergi';
import Informasi from './pages/Informasi';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="profil/sejarah" element={<Sejarah />} />
          <Route path="profil/visi-misi" element={<VisiMisi />} />
          <Route path="profil/pemerintahan" element={<Pemerintahan />} />
          <Route path="profil/infrastruktur" element={<Infrastruktur />} />
          <Route path="profil/lokasi" element={<Lokasi />} />
          <Route path="infografis" element={<Infografis />} />
          <Route path="potensi" element={<Potensi />} />
          <Route path="sinergi" element={<Sinergi />} />
          <Route path="informasi" element={<Informasi />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
