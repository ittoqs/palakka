import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { desaData } from '../data/desa';

export default function Infografis() {
  const genderData = [
    { name: 'Laki-Laki', value: desaData.penduduk.lakiLaki },
    { name: 'Perempuan', value: desaData.penduduk.perempuan },
  ];
  const COLORS = ['#3b82f6', '#ec4899'];

  const kesejahteraanData = [
    { name: 'Pra Sejahtera', value: desaData.kesejahteraan.praSejahtera },
    { name: 'Sejahtera', value: desaData.kesejahteraan.sejahtera },
  ];
  const WELFARE_COLORS = ['#f59e0b', '#10b981'];

  const pekerjaanData = desaData.pekerjaan.map(p => ({
    name: p.nama,
    Persentase: p.persen
  }));

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Infografis Data Desa</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Visualisasi data kependudukan, kesejahteraan, dan mata pencaharian masyarakat Desa Palakka.
        </p>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-100 flex flex-col justify-center items-center text-center">
          <span className="text-brand-500 font-bold text-sm uppercase tracking-wider mb-2">Total Penduduk</span>
          <span className="text-5xl font-extrabold text-gray-900">{desaData.penduduk.total}</span>
          <span className="text-gray-500 mt-2">Jiwa</span>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-100 flex flex-col justify-center items-center text-center">
          <span className="text-emerald-500 font-bold text-sm uppercase tracking-wider mb-2">Keluarga Sejahtera</span>
          <span className="text-5xl font-extrabold text-gray-900">{desaData.kesejahteraan.sejahtera}</span>
          <span className="text-gray-500 mt-2">Kepala Keluarga</span>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-100 flex flex-col justify-center items-center text-center">
          <span className="text-amber-500 font-bold text-sm uppercase tracking-wider mb-2">Mayoritas Pekerjaan</span>
          <span className="text-4xl font-extrabold text-gray-900">Petani</span>
          <span className="text-gray-500 mt-2">60% dari populasi bekerja</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Demografi Penduduk */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center border-b pb-4">Demografi Berdasarkan Jenis Kelamin</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} Jiwa`, 'Jumlah']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Kesejahteraan */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center border-b pb-4">Tingkat Kesejahteraan</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={kesejahteraanData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {kesejahteraanData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={WELFARE_COLORS[index % WELFARE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} Jiwa`, 'Jumlah']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Mata Pencaharian */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-6 text-center border-b pb-4">Mata Pencaharian Penduduk (%)</h3>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={pekerjaanData}
              margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} interval={0} tick={{fontSize: 12}} />
              <YAxis />
              <Tooltip cursor={{fill: '#f3f4f6'}} />
              <Bar dataKey="Persentase" fill="#3ba46d" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
