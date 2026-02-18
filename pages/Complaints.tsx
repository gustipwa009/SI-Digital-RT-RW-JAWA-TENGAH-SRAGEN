import React, { useState } from 'react';
import { Complaint } from '../types';
import { MessageSquareWarning, Megaphone, CheckCircle2, CircleDashed, Filter } from 'lucide-react';

interface ComplaintsProps {
  complaints: Complaint[];
  onAdd: (c: Omit<Complaint, 'id' | 'status'>) => void;
  onUpdateStatus: (id: string, status: 'Diterima' | 'Diproses' | 'Selesai') => void;
}

const Complaints: React.FC<ComplaintsProps> = ({ complaints, onAdd, onUpdateStatus }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    residentName: '',
    category: 'Fasilitas' as Complaint['category'],
    description: '',
    priority: 'Sedang' as Complaint['priority'],
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setIsModalOpen(false);
    setFormData({
      residentName: '',
      category: 'Fasilitas',
      description: '',
      priority: 'Sedang',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Diterima': return 'bg-slate-100 text-slate-600';
      case 'Diproses': return 'bg-blue-50 text-blue-600';
      case 'Selesai': return 'bg-emerald-50 text-emerald-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'Tinggi': return 'text-red-600 bg-red-50 border-red-100';
      case 'Sedang': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Rendah': return 'text-blue-600 bg-blue-50 border-blue-100';
      default: return 'text-slate-600';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Aduan & Aspirasi</h2>
          <p className="text-slate-500 mt-1">Saluran komunikasi warga untuk lingkungan yang lebih baik.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-red-600/30 transition-all"
        >
          <Megaphone className="w-5 h-5" />
          Buat Laporan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {complaints.map((complaint) => (
          <div key={complaint.id} className="bg-white rounded-3xl shadow-card border border-slate-100 overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300">
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getPriorityStyle(complaint.priority)}`}>
                  {complaint.priority}
                </span>
                <span className="text-xs font-medium text-slate-400">{new Date(complaint.date).toLocaleDateString('id-ID', {day:'numeric', month:'short'})}</span>
              </div>
              
              <h4 className="font-bold text-slate-900 text-lg mb-2">{complaint.category}</h4>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">"{complaint.description}"</p>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-slate-600 font-bold text-xs">
                  {complaint.residentName.charAt(0)}
                </div>
                <div className="text-xs">
                   <p className="font-bold text-slate-700">{complaint.residentName}</p>
                   <p className="text-slate-400">Pelapor</p>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50/80 p-4 border-t border-slate-100 flex justify-between items-center backdrop-blur-sm">
              <span className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${getStatusStyle(complaint.status)}`}>
                {complaint.status === 'Selesai' && <CheckCircle2 className="w-3.5 h-3.5" />}
                {complaint.status === 'Diproses' && <CircleDashed className="w-3.5 h-3.5 animate-spin-slow" />}
                {complaint.status}
              </span>

              {complaint.status !== 'Selesai' && (
                  <button 
                    onClick={() => onUpdateStatus(complaint.id, complaint.status === 'Diterima' ? 'Diproses' : 'Selesai')}
                    className="text-xs bg-white border border-slate-200 hover:border-pendopo-300 hover:text-pendopo-600 text-slate-600 px-4 py-2 rounded-lg shadow-sm transition-all font-medium"
                  >
                    {complaint.status === 'Diterima' ? 'Proses Laporan' : 'Tandai Selesai'}
                  </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {complaints.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
             <MessageSquareWarning className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Belum ada aduan</h3>
          <p className="text-slate-500">Lingkungan aman dan nyaman.</p>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md transform transition-all">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">Form Aduan Warga</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Nama Pelapor</label>
                <input required type="text" className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none" placeholder="Nama Anda (atau 'Anonim')" value={formData.residentName} onChange={e => setFormData({...formData, residentName: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-500 uppercase">Kategori</label>
                   <select className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as Complaint['category']})}>
                     <option value="Fasilitas">Fasilitas Umum</option>
                     <option value="Keamanan">Keamanan</option>
                     <option value="Kebersihan">Kebersihan</option>
                     <option value="Sosial">Sosial</option>
                     <option value="Lainnya">Lainnya</option>
                   </select>
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-500 uppercase">Prioritas</label>
                   <select className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none" value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value as Complaint['priority']})}>
                     <option value="Rendah">Rendah</option>
                     <option value="Sedang">Sedang</option>
                     <option value="Tinggi">Tinggi (Darurat)</option>
                   </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Detail Aduan</label>
                <textarea required rows={4} className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none resize-none" placeholder="Jelaskan masalah secara rinci..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl font-medium">Batal</button>
                <button type="submit" className="px-5 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 font-medium shadow-lg">Kirim Aduan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Complaints;
