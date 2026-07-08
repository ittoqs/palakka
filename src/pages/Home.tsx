import { ArrowRight, Users, Landmark, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { desaData } from '../data/desa';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.jpeg" 
            alt="Pemandangan Desa" 
            className="w-full h-full object-cover"
            onError={(e) => {
               e.currentTarget.src = 'https://images.unsplash.com/photo-1592659762303-90081d34b277?q=80&w=2000&auto=format&fit=crop';
            }}
          />
          <div className="absolute inset-0 bg-brand-950/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-accent-400 text-brand-950 text-sm font-bold mb-6 shadow-md">
            Selamat Datang di Portal Resmi
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight drop-shadow-lg">
            Desa <span className="text-accent-400">Palakka</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            Menuju desa mandiri, inovatif, dan sejahtera dengan mengedepankan kearifan lokal serta pemanfaatan potensi pertanian secara optimal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/profil/sejarah" className="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2">
              Jelajahi Profil <ArrowRight size={20} />
            </Link>
            <Link to="/potensi" className="px-8 py-4 bg-white text-brand-700 hover:bg-gray-100 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">
              Lihat Potensi
            </Link>
          </div>
        </div>
      </section>

      {/* Sambutan Kepala Desa */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3">
              <div className="relative">
                <div className="absolute -inset-4 bg-accent-400 rounded-3xl transform rotate-3"></div>
                <img 
                  src="/kepala desa.jpeg" 
                  alt="Kepala Desa Palakka" 
                  className="relative rounded-2xl shadow-xl w-full object-cover aspect-[3/4]"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x500';
                  }}
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border-2 border-brand-100">
                  <p className="font-bold text-gray-900 text-lg">Muhtar, SP</p>
                  <p className="text-sm text-brand-600 font-bold">Kepala Desa Palakka</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Sambutan Kepala Desa</h2>
              <div className="prose prose-lg text-gray-600">
                <p>
                  Assalamu'alaikum Warahmatullahi Wabarakatuh.
                </p>
                <p>
                  Selamat datang di website resmi Pemerintah Desa Palakka, Kecamatan Kahu, Kabupaten Bone. Website ini hadir sebagai wujud komitmen kami dalam mengedepankan transparansi informasi dan tata kelola pemerintahan desa yang baik (Good Governance).
                </p>
                <p>
                  Desa Palakka memiliki potensi sumber daya alam yang melimpah, khususnya di bidang pertanian, yang menjadi tulang punggung perekonomian masyarakat kami. Melalui sinergi bersama seluruh elemen masyarakat, kami terus berupaya membangun desa ini menjadi lebih maju, mandiri, dan sejahtera.
                </p>
                <p>
                  Mari bersama-sama membangun desa kita tercinta.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-brand-600 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl text-center text-gray-800 shadow-xl border-b-4 border-accent-400">
              <div className="bg-brand-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-brand-600">
                <Users size={32} />
              </div>
              <h3 className="text-4xl font-extrabold text-brand-700 mb-2">{desaData.penduduk.total}</h3>
              <p className="text-gray-600 font-medium">Total Penduduk (Jiwa)</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center text-gray-800 shadow-xl border-b-4 border-accent-400">
              <div className="bg-brand-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-brand-600">
                <Map size={32} />
              </div>
              <h3 className="text-4xl font-extrabold text-brand-700 mb-2">{desaData.luas}</h3>
              <p className="text-gray-600 font-medium">Luas Wilayah</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center text-gray-800 shadow-xl border-b-4 border-accent-400">
              <div className="bg-brand-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-brand-600">
                <Landmark size={32} />
              </div>
              <h3 className="text-4xl font-extrabold text-brand-700 mb-2">{desaData.dusun.length}</h3>
              <p className="text-gray-600 font-medium">Jumlah Dusun</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center text-gray-800 shadow-xl border-b-4 border-accent-400">
              <div className="bg-brand-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-brand-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
              </div>
              <h3 className="text-4xl font-extrabold text-brand-700 mb-2">60%</h3>
              <p className="text-gray-600 font-medium">Mayoritas Petani</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
