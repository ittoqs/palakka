import { Target, Compass, CheckCircle2 } from 'lucide-react';
import { desaData } from '../../data/desa';

export default function VisiMisi() {
  const misiList = [
    "Meningkatkan kualitas tata kelola pemerintahan desa yang bersih, transparan, dan berorientasi pada pelayanan masyarakat.",
    "Mengoptimalkan pemanfaatan sumber daya alam, khususnya sektor pertanian dan perkebunan, melalui penerapan teknologi tepat guna.",
    "Meningkatkan kualitas sumber daya manusia melalui pendampingan pendidikan, kesehatan (Posyandu), dan pemberdayaan perempuan (PKK).",
    "Membangun dan memelihara infrastruktur desa yang memadai guna menunjang mobilitas dan perekonomian warga.",
    "Menumbuhkembangkan usaha ekonomi kerakyatan melalui BUMDes dan kelompok tani yang mandiri dan berdaya saing."
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Visi & Misi</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Arah dan tujuan pembangunan Desa {desaData.nama} menuju desa yang mandiri, maju, dan sejahtera.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Visi Section */}
        <div className="md:col-span-5 relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-400 to-brand-600 rounded-3xl transform -rotate-2 group-hover:rotate-0 transition-transform duration-300"></div>
          <div className="relative h-full bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col justify-center text-center">
            <div className="bg-brand-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target size={40} className="text-brand-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wider">Visi Desa</h2>
            <p className="text-xl font-medium text-gray-700 leading-relaxed italic">
              "Terwujudnya Desa {desaData.nama} yang Mandiri, Inovatif, Sejahtera, dan Berbudaya melalui Pemberdayaan Ekonomi Kerakyatan dan Pertanian yang Berkelanjutan."
            </p>
          </div>
        </div>

        {/* Misi Section */}
        <div className="md:col-span-7 bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
          <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-6">
            <div className="bg-brand-50 p-3 rounded-xl">
              <Compass size={28} className="text-brand-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Misi Desa</h2>
          </div>
          
          <ul className="space-y-6">
            {misiList.map((misi, idx) => (
              <li key={idx} className="flex items-start gap-4">
                <CheckCircle2 size={24} className="text-brand-500 shrink-0 mt-1" />
                <p className="text-gray-700 leading-relaxed text-lg">{misi}</p>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
