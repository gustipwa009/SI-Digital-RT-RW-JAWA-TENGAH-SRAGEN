import React, { useState } from 'react';
import { LetterRequest, Resident } from '../types';
import { FileText, CheckCircle, Clock, Printer, ChevronRight } from 'lucide-react';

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

  const handlePrint = (e: React.MouseEvent, letter: LetterRequest) => {
    e.stopPropagation();
    alert(`Mencetak ${letter.type}...`);
  };

  return (
    <div className="space-y-8">
       <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Persuratan</h2>
          <p className="text-slate-500 mt-1">Buat dan kelola surat pengantar warga.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-pendopo-600 hover:bg-pendopo-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-pendopo-600/30 transition-all"
        >
          <FileText className="w-5 h-5" />
          Buat Surat Baru
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {letters.map((letter) => (
          <div key={letter.id} className="bg-white p-6 rounded-3xl shadow-card border border-slate-100 hover:shadow-soft transition-all duration-300 group relative">
            <div className="flex justify-between items-start mb-4">
               <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${letter.status === 'Selesai' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                 {letter.status === 'Selesai' ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
               </div>
               <div className="px-3 py-1 bg-slate-50 rounded-full text-xs font-medium text-slate-500">
                  {new Date(letter.date).toLocaleDateString('id-ID', {day: 'numeric', month: 'short'})}
               </div>
            </div>
            
            <h4 className="font-bold text-slate-900 text-lg mb-1 line-clamp-1">{letter.type}</h4>
            <p className="text-sm text-slate-500 mb-6">Pemohon: <span className="text-slate-700 font-medium">{letter.residentName}</span></p>

            <div className="flex items-center gap-2 pt-4 border-t border-slate-50">
               {letter.status === 'Pending' ? (
                <button 
                  onClick={() => onUpdateStatus(letter.id, 'Selesai')}
                  className="flex-1 py-2 bg-emerald-600 text-white text-sm font-medium rounded-xl hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  Selesaikan
                </button>
               ) : (
                 <div className="flex-1 text-sm font-medium text-emerald-600 flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" /> Selesai dicetak
                 </div>
               )}
               <button 
                onClick={(e) => handlePrint(e, letter)}
                className="w-10 h-10 flex items-center justify-center bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors"
                title="Cetak"
               >
                 <Printer className="w-4 h-4" />
               </button>
            </div>
          </div>
        ))}
        
        {/* Empty State / Add New Placeholder */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-6 text-slate-400 hover:border-pendopo-300 hover:text-pendopo-600 hover:bg-pendopo-50/50 transition-all min-h-[200px]"
        >
           <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-3">
              <FileText className="w-6 h-6" />
           </div>
           <span className="font-medium">Tambah Surat Manual</span>
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md transform transition-all">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">Buat Surat Baru</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
               <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Pemohon</label>
                <select required className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none" value={formData.residentId} onChange={e => setFormData({...formData, residentId: e.target.value})}>
                   <option value="">Pilih Warga</option>
                   {residents.map(r => (
                     <option key={r.id} value={r.id}>{r.name} - {r.nik}</option>
                   ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Jenis Surat</label>
                <select className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                  <option value="Surat Pengantar">Surat Pengantar RT/RW</option>
                  <option value="Surat Keterangan Domisili">Surat Keterangan Domisili</option>
                  <option value="Surat Keterangan Tidak Mampu">Surat Keterangan Tidak Mampu (SKTM)</option>
                  <option value="Surat Izin Keramaian">Surat Izin Keramaian</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Tanggal</label>
                <input type="date" className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl font-medium">Batal</button>
                <button type="submit" className="px-5 py-2.5 bg-pendopo-600 text-white rounded-xl hover:bg-pendopo-700 font-medium shadow-lg">Buat Surat</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Letters;
