import { Building2, GraduationCap, Home, Activity } from 'lucide-react';

export default function Infrastruktur() {
  const umum = [ { jenis: "Pasar", jumlah: 1 }, { jenis: "Pelabuhan", jumlah: 0 }, { jenis: "Terminal", jumlah: 0 } ];
  const pendidikan = [ { jenis: "TK", jumlah: 3 }, { jenis: "SD", jumlah: 1 }, { jenis: "SMP / Tsanawiyah", jumlah: 0 } ];
  const agama = [ { jenis: "Mesjid", jumlah: 6 }, { jenis: "Mushollah", jumlah: 1 }, { jenis: "Gereja", jumlah: 0 } ];
  const transportasi = [ { jenis: "Jalan Provinsi", panjang: 6 }, { jenis: "Jalan Kabupaten", panjang: 8 }, { jenis: "Jalan Kecamatan/Desa", panjang: 10 } ];
  const jalan = [ { jenis: "Aspal", panjang: 6 }, { jenis: "Sirtu", panjang: 14 }, { jenis: "Tanah", panjang: 4 } ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Aset & Infrastruktur Desa</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Fasilitas umum, sarana pendidikan, rumah ibadah, dan infrastruktur jalan yang menunjang aktivitas masyarakat Desa Palakka.
        </p>
      </div>

      {/* Galeri Infrastruktur */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="rounded-2xl overflow-hidden shadow-lg h-64 relative group">
          <img src="/pasar desa.png" alt="Pasar Desa" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" onError={(e) => e.currentTarget.style.display='none'} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
            <h3 className="text-white font-bold text-xl">Fasilitas Ekonomi (Pasar)</h3>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lg h-64 relative group">
          <img src="/sekolah.png" alt="Sekolah" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" onError={(e) => e.currentTarget.style.display='none'} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
            <h3 className="text-white font-bold text-xl">Sarana Pendidikan</h3>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lg h-64 relative group">
          <img src="/jalan sirtu.png" alt="Jalan Desa" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" onError={(e) => e.currentTarget.style.display='none'} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
            <h3 className="text-white font-bold text-xl">Infrastruktur Jalan</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Sarana Umum & Pendidikan */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-brand-100 rounded-xl text-brand-600"><Building2 size={24} /></div>
              <h3 className="text-2xl font-bold text-gray-900">Sarana Umum</h3>
            </div>
            <ul className="space-y-4">
              {umum.map((item, idx) => (
                <li key={idx} className="flex justify-between items-center border-b border-gray-50 pb-2">
                  <span className="text-gray-700">{item.jenis}</span>
                  <span className="font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">{item.jumlah} Unit</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-blue-100 rounded-xl text-blue-600"><GraduationCap size={24} /></div>
              <h3 className="text-2xl font-bold text-gray-900">Sarana Pendidikan</h3>
            </div>
            <ul className="space-y-4">
              {pendidikan.map((item, idx) => (
                <li key={idx} className="flex justify-between items-center border-b border-gray-50 pb-2">
                  <span className="text-gray-700">{item.jenis}</span>
                  <span className="font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">{item.jumlah} Unit</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sarana Ibadah & Transportasi */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-amber-100 rounded-xl text-amber-600"><Home size={24} /></div>
              <h3 className="text-2xl font-bold text-gray-900">Sarana Keagamaan</h3>
            </div>
            <ul className="space-y-4">
              {agama.map((item, idx) => (
                <li key={idx} className="flex justify-between items-center border-b border-gray-50 pb-2">
                  <span className="text-gray-700">{item.jenis}</span>
                  <span className="font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">{item.jumlah} Unit</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-brand-900 p-8 rounded-3xl shadow-lg text-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-brand-800 rounded-xl text-brand-300"><Activity size={24} /></div>
              <h3 className="text-2xl font-bold">Transportasi & Kualitas Jalan</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-8">
              <div>
                <h4 className="text-brand-300 font-semibold mb-4 uppercase text-sm tracking-wider">Status Jalan</h4>
                <ul className="space-y-3">
                  {transportasi.map((item, idx) => (
                    <li key={idx} className="flex justify-between items-center">
                      <span className="text-gray-300 text-sm">{item.jenis}</span>
                      <span className="font-bold text-white">{item.panjang} KM</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-brand-300 font-semibold mb-4 uppercase text-sm tracking-wider">Kualitas</h4>
                <ul className="space-y-3">
                  {jalan.map((item, idx) => (
                    <li key={idx} className="flex justify-between items-center">
                      <span className="text-gray-300 text-sm">{item.jenis}</span>
                      <span className="font-bold text-white bg-brand-800 px-2 py-1 rounded text-xs">{item.panjang} KM</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-brand-800 flex justify-between items-center">
              <span className="text-lg">Total Panjang Jalan:</span>
              <span className="text-3xl font-extrabold text-brand-400">24 KM</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
