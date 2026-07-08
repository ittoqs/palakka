import { Bell, Calendar, Megaphone, FileText } from 'lucide-react';

export default function Informasi() {
  const berita = [
    {
      kategori: "Pemerintahan",
      tanggal: "Tahun 2024",
      judul: "Pengukuhan Perpanjangan Jabatan Kepala Desa",
      desc: "Kepala Desa Muhtar, SP resmi mendapatkan pengukuhan perpanjangan jabatan dari 6 tahun menjadi 8 tahun sesuai dengan Undang-Undang Nomor 3 Tahun 2024 Tentang Desa.",
      icon: <FileText size={20} />
    },
    {
      kategori: "Pertanian",
      tanggal: "Sedang Berlangsung",
      judul: "Optimalisasi Peninjauan Kolam Ikan",
      desc: "Kegiatan rutin warga Desa Palakka dalam memantau dan mengembangkan potensi budidaya perikanan sebagai sumber ekonomi sekunder masyarakat.",
      icon: <Bell size={20} />
    },
    {
      kategori: "Kegiatan Warga",
      tanggal: "Musiman",
      judul: "Pesta Panen Raya dan Gotong Royong",
      desc: "Menyambut hasil panen yang melimpah, warga bergotong royong membersihkan lingkungan dan mengadakan syukuran di tingkat dusun.",
      icon: <Calendar size={20} />
    }
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-200 pb-6 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 flex items-center gap-3">
            <Megaphone className="text-brand-500" size={36} /> Papan Informasi
          </h1>
          <p className="text-lg text-gray-600">Berita, pengumuman, dan agenda terkini seputar Desa Palakka.</p>
        </div>
        <button className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
          Lihat Semua Berita
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Berita Utama */}
        <div className="lg:col-span-2 space-y-6">
          {berita.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6">
              <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 shrink-0">
                {item.icon}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">{item.kategori}</span>
                  <span className="text-brand-600 text-sm font-semibold">{item.tanggal}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.judul}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Pengumuman */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-brand-900 p-6 rounded-2xl text-white shadow-lg">
            <h3 className="text-xl font-bold mb-4 border-b border-brand-800 pb-2">Pengumuman Penting</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-brand-400 mt-2 shrink-0"></div>
                <p className="text-brand-100 text-sm">Himbauan pembasmian hama tikus serentak untuk menjaga stabilitas hasil panen persawahan.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-brand-400 mt-2 shrink-0"></div>
                <p className="text-brand-100 text-sm">Jadwal imunisasi Posyandu balita diadakan setiap minggu kedua setiap bulannya di balai desa.</p>
              </li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Agenda Mendatang</h3>
            <div className="text-center py-8 text-gray-500">
              <Calendar size={48} className="mx-auto text-gray-200 mb-3" />
              <p>Belum ada agenda dalam waktu dekat.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
