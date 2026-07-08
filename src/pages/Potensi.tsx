import { Sprout, Briefcase, ChevronRight } from 'lucide-react';

export default function Potensi() {
  const potensiImages = [
    { src: "/pertanian modern.jpeg", title: "Pertanian Modern", desc: "Penerapan sistem pertanian modern untuk hasil panen yang lebih maksimal." },
    { src: "/budidaya ikan.jpeg", title: "Budidaya Perikanan", desc: "Memanfaatkan lahan air untuk budidaya ikan tawar guna menunjang gizi masyarakat." },
    { src: "/petanian subur.jpeg", title: "Perkebunan Subur", desc: "Lahan perkebunan yang hijau dan subur yang dikelola secara optimal oleh warga." },
    { src: "/pesta panen.jpeg", title: "Pesta Panen Raya", desc: "Tradisi syukur atas hasil panen melimpah yang mempererat kebersamaan." },
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Potensi Desa Palakka</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Mengeksplorasi kekayaan Sumber Daya Alam (SDA) dan Sumber Daya Manusia (SDM) yang menjadi pendorong utama kemajuan desa.
        </p>
      </div>

      {/* SDM vs SDA split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        
        {/* SDA */}
        <div className="bg-brand-50 p-8 rounded-3xl border border-brand-100">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 bg-brand-500 rounded-2xl text-white shadow-lg"><Sprout size={32} /></div>
            <h2 className="text-3xl font-bold text-gray-900">Sumber Daya Alam</h2>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <ChevronRight className="text-brand-500 shrink-0 mt-1" />
              <p className="text-gray-700">Lahan pertanian terutama persawahan masih dapat ditingkatkan produktivitasnya karena saat ini belum dikerjakan secara optimal.</p>
            </li>
            <li className="flex gap-3">
              <ChevronRight className="text-brand-500 shrink-0 mt-1" />
              <p className="text-gray-700">Lahan pekarangan yang subur, berpeluang besar untuk dikelola menjadi lumbung hidup keluarga.</p>
            </li>
            <li className="flex gap-3">
              <ChevronRight className="text-brand-500 shrink-0 mt-1" />
              <p className="text-gray-700">Sangat potensial untuk mengembangkan ternak (Kerbau, Sapi, Kambing) berkat ketersediaan pakan dari kebun warga.</p>
            </li>
            <li className="flex gap-3">
              <ChevronRight className="text-brand-500 shrink-0 mt-1" />
              <p className="text-gray-700">Berpotensi dikembangkan sebagai sentra jajanan dan makanan lokal skala Home Industry.</p>
            </li>
          </ul>
        </div>

        {/* SDM */}
        <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 bg-amber-500 rounded-2xl text-white shadow-lg"><Briefcase size={32} /></div>
            <h2 className="text-3xl font-bold text-gray-900">Sumber Daya Manusia</h2>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <ChevronRight className="text-amber-500 shrink-0 mt-1" />
              <p className="text-gray-700">Jumlah penduduk usia produktif cukup tinggi, menunjang kebutuhan tenaga kerja terampil masa depan.</p>
            </li>
            <li className="flex gap-3">
              <ChevronRight className="text-amber-500 shrink-0 mt-1" />
              <p className="text-gray-700">Kemampuan bertani turun-temurun menjadi modal keahlian lokal yang kuat.</p>
            </li>
            <li className="flex gap-3">
              <ChevronRight className="text-amber-500 shrink-0 mt-1" />
              <p className="text-gray-700">Besarnya potensi pemberdayaan perempuan untuk mendorong ekonomi kreatif (Home Industry).</p>
            </li>
            <li className="flex gap-3">
              <ChevronRight className="text-amber-500 shrink-0 mt-1" />
              <p className="text-gray-700">Kelembagaan desa yang aktif dan rukun mendukung setiap program pemberdayaan masyarakat.</p>
            </li>
          </ul>
        </div>

      </div>

      {/* Galeri Potensi */}
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Galeri Potensi Alam & Pertanian</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {potensiImages.map((img, index) => (
          <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group">
            <div className="h-48 overflow-hidden">
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/300x200?text=Gambar+Potensi';
                }}
              />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-gray-900 mb-2">{img.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-3">{img.desc}</p>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
