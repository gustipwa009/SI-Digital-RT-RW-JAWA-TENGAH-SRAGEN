import React, { useState } from 'react';
import { LetterRequest, Resident } from '../types';
import { FileText, CheckCircle, Clock, Printer } from 'lucide-react';

interface LettersProps {
  letters: LetterRequest[];
  residents: Resident[];
  onAdd: (l: Omit<LetterRequest, 'id' | 'status'>) => void;
  onUpdateStatus: (id: string, status: 'Pending' | 'Selesai') => void;
}

const Letters: React.FC<LettersProps> = ({ letters, residents, onAdd, onUpdateStatus }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    residentId: '',
    type: 'Surat Pengantar',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resident = residents.find(r => r.id === formData.residentId);
    if (resident) {
      onAdd({
        residentId: resident.id,
        residentName: resident.name,
        type: formData.type,
        date: formData.date
      });
      setIsModalOpen(false);
    }
  };

  const handlePrint = (letter: LetterRequest) => {
    alert(`Mencetak ${letter.type} untuk ${letter.residentName}... \n(Simulasi Fitur Print)`);
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-serif font-bold text-pendopo-900">Layanan Surat</h2>
          <p className="text-pendopo-600">Pembuatan surat pengantar dan administrasi warga.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-pendopo-700 hover:bg-pendopo-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm"
        >
          <FileText className="w-5 h-5" />
          Buat Surat Baru
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {letters.map((letter) => (
          <div key={letter.id} className="bg-white p-5 rounded-xl shadow-sm border border-pendopo-100 flex justify-between items-center group hover:border-pendopo-300 transition-colors">
            <div className="flex items-start gap-4">
               <div className={`p-3 rounded-lg ${letter.status === 'Selesai' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                 {letter.status === 'Selesai' ? <CheckCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
               </div>
               <div>
                 <h4 className="font-bold text-gray-900">{letter.type}</h4>
                 <p className="text-sm text-gray-600">Pemohon: {letter.residentName}</p>
                 <p className="text-xs text-gray-400 mt-1">{new Date(letter.date).toLocaleDateString('id-ID')}</p>
               </div>
            </div>
            <div className="flex flex-col gap-2">
              {letter.status === 'Pending' && (
                <button 
                  onClick={() => onUpdateStatus(letter.id, 'Selesai')}
                  className="px-3 py-1 bg-emerald-600 text-white text-xs rounded hover:bg-emerald-700 transition-colors"
                >
                  Tandai Selesai
                </button>
              )}
              <button 
                onClick={() => handlePrint(letter)}
                className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded hover:bg-gray-200 flex items-center gap-1 justify-center"
              >
                <Printer className="w-3 h-3" /> Cetak
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-pendopo-900">Buat Surat Baru</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
               <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pemohon (Warga)</label>
                <select required className="w-full p-2 border rounded-lg" value={formData.residentId} onChange={e => setFormData({...formData, residentId: e.target.value})}>
                   <option value="">-- Pilih Warga --</option>
                   {residents.map(r => (
                     <option key={r.id} value={r.id}>{r.name} - {r.nik}</option>
                   ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Surat</label>
                <select className="w-full p-2 border rounded-lg" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                  <option value="Surat Pengantar">Surat Pengantar RT/RW</option>
                  <option value="Surat Keterangan Domisili">Surat Keterangan Domisili</option>
                  <option value="Surat Keterangan Tidak Mampu">Surat Keterangan Tidak Mampu (SKTM)</option>
                  <option value="Surat Izin Keramaian">Surat Izin Keramaian</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
                <input type="date" className="w-full p-2 border rounded-lg" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Batal</button>
                <button type="submit" className="px-4 py-2 bg-pendopo-700 text-white rounded-lg hover:bg-pendopo-800">Buat Surat</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Letters;
