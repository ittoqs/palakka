import { desaData } from '../data/desa';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/logodesa.png" alt="Logo" className="h-12 w-12 bg-white rounded-full p-1" onError={(e) => e.currentTarget.style.display='none'} />
              <div>
                <h2 className="font-bold text-2xl tracking-tight">Desa {desaData.nama}</h2>
                <p className="text-brand-300 text-sm">Kecamatan {desaData.kecamatan}</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Website resmi Desa {desaData.nama}, menyajikan informasi terkini seputar profil, potensi, sinergi, dan pelayanan masyarakat secara transparan dan informatif.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 border-b-2 border-accent-400 pb-2 inline-block">Kontak Kami</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-300 items-start">
                <MapPin className="text-accent-400 shrink-0 mt-1" size={18} />
                <span className="text-sm">Kantor Kepala Desa {desaData.nama}, Kec. {desaData.kecamatan}, Kab. {desaData.kabupaten}, Sulawesi Selatan</span>
              </li>
              <li className="flex gap-3 text-gray-300 items-center">
                <Phone className="text-accent-400 shrink-0" size={18} />
                <span className="text-sm">+6281242222268</span>
              </li>
              <li className="flex gap-3 text-gray-300 items-center">
                <Mail className="text-accent-400 shrink-0" size={18} />
                <span className="text-sm">pemdes@{desaData.nama.toLowerCase()}.desa.id</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 border-b-2 border-accent-400 pb-2 inline-block">Tautan Cepat</h3>
            <ul className="grid grid-cols-2 gap-3 text-sm text-gray-400">
              <li><a href="/profil/sejarah" className="hover:text-brand-300 transition-colors">Sejarah</a></li>
              <li><a href="/profil/pemerintahan" className="hover:text-brand-300 transition-colors">Pemerintahan</a></li>
              <li><a href="/potensi" className="hover:text-brand-300 transition-colors">Potensi Desa</a></li>
              <li><a href="/sinergi" className="hover:text-brand-300 transition-colors">Sinergi & Lembaga</a></li>
              <li><a href="/infografis" className="hover:text-brand-300 transition-colors">Infografis Data</a></li>
              <li><a href="https://idm.kemendesa.go.id/" target="_blank" rel="noreferrer" className="hover:text-brand-300 transition-colors">Status IDM</a></li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-brand-900 pt-8 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Pemerintah Desa {desaData.nama}. Hak Cipta Dilindungi.</p>
          <p className="mt-2 md:mt-0">Dikelola oleh Pemdes {desaData.nama}</p>
        </div>
      </div>
    </footer>
  );
}
