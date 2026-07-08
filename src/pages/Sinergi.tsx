import { HeartPulse, Users, Shovel, ShieldCheck } from 'lucide-react';

export default function Sinergi() {
  const lembaga = [
    {
      title: "Posyandu & Kesehatan",
      desc: "Menjamin kesehatan ibu, anak, dan balita di Desa Palakka. Saat ini terdapat kebutuhan peningkatan kader kesehatan untuk pelayanan prima.",
      icon: <HeartPulse size={32} />,
      color: "text-rose-500",
      bgColor: "bg-rose-50",
      img: "/posyandu.png"
    },
    {
      title: "PKK & Pemberdayaan Wanita",
      desc: "Pemberdayaan Kesejahteraan Keluarga (PKK) berperan penting menggerakkan wanita tani dan industri rumah tangga untuk perekonomian mikro.",
      icon: <Users size={32} />,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      img: "/imunisasi.jpeg"
    },
    {
      title: "Kelompok Tani & Gotong Royong",
      desc: "Wadah kolaborasi petani (Gapoktan, Pemuda Tani) untuk menunjang 60% penduduk yang bekerja sebagai petani dan menjaga ketahanan pangan.",
      icon: <Shovel size={32} />,
      color: "text-brand-600",
      bgColor: "bg-brand-50",
      img: "/gotong royong.jpeg"
    },
    {
      title: "Keamanan & Ketertiban",
      desc: "Kolaborasi antar warga, pemerintah desa, dan aparat untuk menjaga kedamaian antar umat beragama serta menciptakan lingkungan kondusif.",
      icon: <ShieldCheck size={32} />,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      img: "/desa sehat.jpeg"
    }
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Sinergi & Kelembagaan</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Membangun desa melalui kolaborasi dan peran aktif berbagai lembaga kemasyarakatan Desa Palakka.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {lembaga.map((item, idx) => (
          <div key={idx} className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden flex flex-col md:flex-row group">
            <div className="md:w-2/5 overflow-hidden">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full min-h-[200px] object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/300?text=Kegiatan+Desa';
                }}
              />
            </div>
            <div className="md:w-3/5 p-6 flex flex-col justify-center">
              <div className={`w-14 h-14 ${item.bgColor} ${item.color} rounded-2xl flex items-center justify-center mb-4`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lembaga Lainnya */}
      <div className="mt-20 bg-brand-900 rounded-3xl p-10 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-800 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
        <h2 className="text-3xl font-bold mb-8 relative z-10">Lembaga Terdaftar Lainnya</h2>
        <div className="relative z-10 flex flex-wrap gap-4">
          {["LPM", "BPD", "Karang Taruna", "Koperasi Seroja", "Klinik Pertanian", "Pos Informasi Agen Hayati (POSIPAH)", "Kelompok PKDRT", "Kelompok Yasinan", "Kelompok SPP", "Komite Sekolah"].map((tag, i) => (
            <span key={i} className="bg-brand-800/80 border border-brand-700 px-4 py-2 rounded-full text-brand-100 font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}
