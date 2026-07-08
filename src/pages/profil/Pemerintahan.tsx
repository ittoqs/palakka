export default function Pemerintahan() {
  const aparat = [
    { nama: "Muhtar, SP", jabatan: "Kepala Desa", keterangan: "Menjabat mulai bulan Desember 2015" },
    { nama: "Muhammad Ishak, S.EI", jabatan: "Sekretaris Desa", keterangan: "Menjabat mulai bulan September 2019" },
    { nama: "Fitriani, S.Hum", jabatan: "Kaur Keuangan", keterangan: "Menjabat mulai bulan September 2019" },
    { nama: "Hasdiana", jabatan: "Kaur Umum & Perencanaan", keterangan: "Menjabat mulai bulan Mei 2022" },
    { nama: "Herdin Hermansyah, S.IP", jabatan: "Kasi Pemerintahan", keterangan: "Menjabat mulai bulan Juli 2022" },
    { nama: "Saparuddin, SM", jabatan: "Kasi Kesejahteraan dan Pelayanan", keterangan: "Menjabat mulai bulan Januari 2017" },
  ];

  const kadus = [
    { nama: "Suherman", jabatan: "Kepala Dusun I (Kallimpo)", keterangan: "Menjabat mulai bulan Januari 2017" },
    { nama: "Haddis", jabatan: "Kepala Dusun II (Pattiro)", keterangan: "Menjabat mulai bulan Januari 2017" },
    { nama: "Amirullah", jabatan: "Kepala Dusun III (Kancirang)", keterangan: "Menjabat mulai bulan Januari 2018" },
    { nama: "Milasari Safri", jabatan: "Kepala Dusun IV (Toli-Toli)", keterangan: "Menjabat mulai bulan Mei 2022" },
    { nama: "Satriani Ambo Ufe", jabatan: "Kepala Dusun V (Gulicca)", keterangan: "Menjabat mulai bulan Juli 2022" },
    { nama: "Abd. Salam", jabatan: "Kepala Dusun VI (Batu Taneng)", keterangan: "Menjabat mulai bulan Januari 2017" },
  ];

  const bpd = [
    { nama: "Ambo Tahe", jabatan: "Ketua BPD", keterangan: "Perwakilan Dusun VI" },
    { nama: "Rahmat Surapati", jabatan: "Wakil Ketua BPD", keterangan: "Perwakilan Dusun I" },
    { nama: "Sukaya", jabatan: "Sekretaris", keterangan: "Perwakilan Dusun V" },
    { nama: "Muh. Irsal", jabatan: "Anggota BPD", keterangan: "Perwakilan Dusun III" },
    { nama: "Akmal", jabatan: "Anggota BPD", keterangan: "Perwakilan Dusun IV" },
    { nama: "Ansar", jabatan: "Anggota BPD", keterangan: "Perwakilan Dusun II" },
    { nama: "A. Fihring", jabatan: "Anggota BPD", keterangan: "Perwakilan Dusun I" },
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Pemerintahan Desa</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Struktur organisasi dan susunan personalia Pemerintah Desa dan Badan Permusyawaratan Desa (BPD).
        </p>
      </div>

      <div className="mb-16 rounded-3xl overflow-hidden shadow-2xl border border-gray-100 max-w-4xl mx-auto">
        <img 
          src="/kantor desa.png" 
          alt="Kantor Desa Palakka" 
          className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700" 
          onError={(e) => e.currentTarget.style.display='none'}
        />
        <div className="bg-brand-900 p-6 text-white text-center">
          <h2 className="text-2xl font-bold">Kantor Kepala Desa Palakka</h2>
          <p className="text-brand-200">Pusat pelayanan masyarakat Desa Palakka</p>
        </div>
      </div>

      <div className="space-y-16">
        {/* Aparat Desa */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <span className="bg-brand-500 w-2 h-8 rounded-full"></span> Data Aparat Desa
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aparat.map((person, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                <h4 className="font-bold text-lg text-brand-700 group-hover:text-brand-600">{person.nama}</h4>
                <p className="text-gray-900 font-semibold mb-2">{person.jabatan}</p>
                <p className="text-sm text-gray-500">{person.keterangan}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Kepala Dusun */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <span className="bg-brand-500 w-2 h-8 rounded-full"></span> Kepala Dusun
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {kadus.map((person, idx) => (
              <div key={idx} className="bg-brand-50/50 p-6 rounded-2xl border border-brand-100/50">
                <h4 className="font-bold text-lg text-gray-900">{person.nama}</h4>
                <p className="text-brand-700 font-medium mb-2">{person.jabatan}</p>
                <p className="text-sm text-gray-500">{person.keterangan}</p>
              </div>
            ))}
          </div>
        </div>

        {/* BPD */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <span className="bg-gray-800 w-2 h-8 rounded-full"></span> Anggota BPD
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bpd.map((person, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900">{person.nama}</h4>
                <p className="text-gray-700 text-sm font-medium mb-2">{person.jabatan}</p>
                <p className="text-xs text-gray-500 bg-gray-50 py-1 px-2 rounded inline-block">{person.keterangan}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
