import { Clock } from 'lucide-react';

export default function Sejarah() {
  const sejarahData = [
    { tahun: "1961 - 1984", kades: "Syahid Anwar", desc: "Desa Palakka membawahi wilayah Kampung Kallimpo, Kampung Toli-Toli dan Kampung Hulo." },
    { tahun: "1984 - 2002", kades: "Andi Nanggung", desc: "Desa Palakka dimekarkan menjadi 2 (dua) yakni Desa Palakka dan Desa Hulo." },
    { tahun: "2002 - 2003", kades: "Drs. Gunadil Ukra (Camat Kahu)", desc: "Menjabat sementara setelah Kepala Desa Andi Nanggung meninggal dunia." },
    { tahun: "2003 - 2008", kades: "Asdar Salam", desc: "Memenangkan pemilihan Kepala Desa terpilih." },
    { tahun: "2009 - 2013", kades: "Asdar Salam", desc: "Terpilih untuk ke 2 (dua) kalinya." },
    { tahun: "2014 - 2015", kades: "Andi Safri, SE (Sekretaris Desa)", desc: "Menjabat sementara karena Kepala Desa mengundurkan diri untuk mencalonkan diri sebagai Anggota Legislatif." },
    { tahun: "2015 - 2021", kades: "Muhtar, SP", desc: "Memimpin Desa Palakka sebagai Kepala Desa terpilih." },
    { tahun: "2021 - 2029", kades: "Muhtar, SP", desc: "Kepala Desa Muhtar, SP Pengukuhan Perpanjangan jabatan dari 6 Tahun Menjadi 8 Tahun (UU No 3 Tahun 2024)." }
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Sejarah Desa</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Menelusuri jejak langkah perjalanan Desa Palakka dari masa ke masa, membangun fondasi kesejahteraan masyarakat.
        </p>
      </div>

      <div className="relative border-l-2 border-brand-200 ml-3 md:ml-6 space-y-12">
        {sejarahData.map((item, index) => (
          <div key={index} className="relative pl-8 md:pl-12">
            <div className="absolute -left-[17px] top-1 bg-white border-4 border-brand-500 rounded-full w-8 h-8 flex items-center justify-center">
              <Clock size={14} className="text-brand-600" />
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <span className="inline-block px-3 py-1 bg-brand-100 text-brand-700 text-sm font-bold rounded-lg w-max">
                  {item.tahun}
                </span>
                <h3 className="text-xl font-bold text-gray-900">{item.kades}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
