import { MapPin, Navigation, Compass } from 'lucide-react';
import { desaData } from '../../data/desa';

export default function Lokasi() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Lokasi & Geografi</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Desa Palakka terletak di wilayah strategis dengan bentang alam dataran rendah, dikelilingi oleh persawahan dan perkebunan yang subur.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Info Cards */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Compass size={100} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <MapPin className="text-brand-500" /> Batas Wilayah
            </h3>
            <ul className="space-y-4">
              <li className="flex justify-between items-center border-b border-gray-50 pb-2">
                <span className="text-gray-500 font-medium">Utara</span>
                <span className="font-semibold text-gray-900 text-right">{desaData.batas.utara}</span>
              </li>
              <li className="flex justify-between items-center border-b border-gray-50 pb-2">
                <span className="text-gray-500 font-medium">Selatan</span>
                <span className="font-semibold text-gray-900 text-right">{desaData.batas.selatan}</span>
              </li>
              <li className="flex justify-between items-center border-b border-gray-50 pb-2">
                <span className="text-gray-500 font-medium">Timur</span>
                <span className="font-semibold text-gray-900 text-right">{desaData.batas.timur}</span>
              </li>
              <li className="flex justify-between items-center border-b border-gray-50 pb-2">
                <span className="text-gray-500 font-medium">Barat</span>
                <span className="font-semibold text-gray-900 text-right">{desaData.batas.barat}</span>
              </li>
            </ul>
          </div>

          <div className="bg-brand-500 p-6 rounded-3xl shadow-lg text-white">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Navigation className="text-brand-200" /> Topografi
            </h3>
            <p className="text-brand-50 leading-relaxed">
              Secara umum keadaan topografi Desa Palakka adalah daerah dataran rendah. Wilayah Dusun Kallimpo, Pattiro, Kancirang, Toli-Toli, Gulicca, dan Batu Taneng didominasi oleh persawahan dan perkebunan yang menunjang sektor pertanian.
            </p>
            <div className="mt-6 pt-4 border-t border-brand-400 flex justify-between items-center">
              <span>Luas Wilayah</span>
              <span className="text-2xl font-bold">{desaData.luas}</span>
            </div>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-4 shadow-xl border border-gray-100 flex flex-col h-[500px]">
          <div className="mb-4 px-2 flex justify-between items-center">
            <h3 className="font-bold text-gray-900">Peta Satelit Desa Palakka</h3>
            <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-600">-4.91784, 120.06688</span>
          </div>
          <div className="w-full h-full rounded-2xl overflow-hidden bg-gray-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3969.8398436577545!2d120.06688400631413!3d-4.9178413912932735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNMKwNTUnMDQuMiJTIDEyMMKwMDQnMDAuOCJF!5e1!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}
