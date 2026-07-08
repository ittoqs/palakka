import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { desaData } from '../data/desa';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [profilOpen, setProfilOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setProfilOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Infografis', path: '/infografis' },
    { name: 'Potensi', path: '/potensi' },
    { name: 'Sinergi', path: '/sinergi' },
    { name: 'Informasi', path: '/informasi' },
  ];

  const profilLinks = [
    { name: 'Sejarah', path: '/profil/sejarah' },
    { name: 'Visi & Misi', path: '/profil/visi-misi' },
    { name: 'Pemerintahan', path: '/profil/pemerintahan' },
    { name: 'Infrastruktur', path: '/profil/infrastruktur' },
    { name: 'IDM', path: 'https://idm.kemendesa.go.id/', external: true },
    { name: 'Lokasi', path: '/profil/lokasi' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white py-4 shadow-sm border-b border-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logodesa.png" alt="Logo Desa" className="h-10 w-10 object-contain" onError={(e) => e.currentTarget.src='https://via.placeholder.com/40'} />
            <div>
              <h1 className="font-bold text-xl text-brand-700 leading-tight">Desa {desaData.nama}</h1>
              <p className="text-xs text-gray-500 font-medium">Kec. {desaData.kecamatan}, Kab. {desaData.kabupaten}</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link to="/" className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-brand-50 hover:text-brand-600 ${location.pathname === '/' ? 'text-brand-600' : 'text-gray-700'}`}>Beranda</Link>
            
            {/* Profil Dropdown */}
            <div className="relative group">
              <button 
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-brand-50 hover:text-brand-600 ${location.pathname.startsWith('/profil') ? 'text-brand-600' : 'text-gray-700'}`}
                onMouseEnter={() => setProfilOpen(true)}
                onMouseLeave={() => setProfilOpen(false)}
              >
                Profil <ChevronDown size={16} />
              </button>
              
              {profilOpen && (
                <div 
                  className="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-2 border border-gray-100"
                  onMouseEnter={() => setProfilOpen(true)}
                  onMouseLeave={() => setProfilOpen(false)}
                >
                  {profilLinks.map(link => (
                    link.external ? (
                      <a key={link.name} href={link.path} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600 transition-colors">
                        {link.name}
                      </a>
                    ) : (
                      <Link key={link.name} to={link.path} className={`block px-4 py-2 text-sm transition-colors hover:bg-brand-50 hover:text-brand-600 ${location.pathname === link.path ? 'text-brand-600 font-semibold bg-brand-50/50' : 'text-gray-700'}`}>
                        {link.name}
                      </Link>
                    )
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(1).map(link => (
              <Link key={link.name} to={link.path} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-brand-50 hover:text-brand-600 ${location.pathname === link.path ? 'text-brand-600' : 'text-gray-700'}`}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-brand-600 focus:outline-none p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:bg-brand-50 hover:text-brand-600">Beranda</Link>
            
            <div className="px-3 py-2 text-base font-medium text-gray-800">Profil Desa</div>
            <div className="pl-6 space-y-1 border-l-2 border-brand-100 ml-4 mb-2">
              {profilLinks.map(link => (
                 link.external ? (
                  <a key={link.name} href={link.path} target="_blank" rel="noopener noreferrer" className="block px-3 py-2 text-sm text-gray-600 hover:text-brand-600">
                    {link.name}
                  </a>
                ) : (
                  <Link key={link.name} to={link.path} className="block px-3 py-2 text-sm text-gray-600 hover:text-brand-600">
                    {link.name}
                  </Link>
                )
              ))}
            </div>

            {navLinks.slice(1).map(link => (
              <Link key={link.name} to={link.path} className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:bg-brand-50 hover:text-brand-600">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
