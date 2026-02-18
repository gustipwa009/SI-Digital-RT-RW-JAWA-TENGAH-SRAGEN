import React, { useState } from 'react';
import { Complaint } from '../types';
import { MessageSquareWarning, Megaphone, CheckCircle2, CircleDashed, AlertTriangle } from 'lucide-react';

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Diterima': return 'bg-gray-100 text-gray-600';
      case 'Diproses': return 'bg-blue-50 text-blue-600';
      case 'Selesai': return 'bg-emerald-50 text-emerald-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Tinggi': return 'text-red-600 bg-red-50';
      case 'Sedang': return 'text-amber-600 bg-amber-50';
      case 'Rendah': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-serif font-bold text-pendopo-900">Aduan & Aspirasi</h2>
          <p className="text-pendopo-600">Layanan pengaduan warga (Sambat RT) dan pelaporan masalah.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-pendopo-700 hover:bg-pendopo-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm"
        >
          <Megaphone className="w-5 h-5" />
          Buat Laporan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {complaints.map((complaint) => (
          <div key={complaint.id} className="bg-white rounded-xl shadow-sm border border-pendopo-100 overflow-hidden flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(complaint.priority)}`}>
                  {complaint.priority}
                </span>
                <span className="text-xs text-gray-400">{new Date(complaint.date).toLocaleDateString('id-ID')}</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2 line-clamp-1">{complaint.category}</h4>
              <p className="text-gray-600 text-sm mb-4 min-h-[3rem] line-clamp-3">"{complaint.description}"</p>
              
              <div className="flex items-center gap-2 text-xs text-gray-500 border-t border-gray-100 pt-3">
                <div className="w-6 h-6 rounded-full bg-pendopo-100 flex items-center justify-center text-pendopo-700">
                  <span className="font-bold">{complaint.residentName.charAt(0)}</span>
                </div>
                Pelapor: {complaint.residentName}
              </div>
            </div>
            
            <div className="bg-gray-50 p-3 border-t border-gray-100 flex justify-between items-center">
              <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(complaint.status)}`}>
                {complaint.status === 'Selesai' && <CheckCircle2 className="w-3 h-3" />}
                {complaint.status === 'Diproses' && <CircleDashed className="w-3 h-3 animate-spin-slow" />}
                {complaint.status === 'Diterima' && <MessageSquareWarning className="w-3 h-3" />}
                {complaint.status}
              </span>

              <div className="flex gap-1">
                {complaint.status !== 'Selesai' && (
                  <button 
                    onClick={() => onUpdateStatus(complaint.id, complaint.status === 'Diterima' ? 'Diproses' : 'Selesai')}
                    className="text-xs bg-white border border-gray-200 hover:bg-pendopo-50 text-gray-700 px-3 py-1 rounded shadow-sm transition-colors"
                  >
                    {complaint.status === 'Diterima' ? 'Proses' : 'Selesaikan'}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {complaints.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
          <MessageSquareWarning className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900">Belum ada aduan</h3>
          <p className="text-gray-500">Lingkungan aman dan nyaman.</p>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-pendopo-900">Form Aduan Warga</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Pelapor</label>
                <input required type="text" className="w-full p-2 border rounded-lg" placeholder="Nama Anda (atau 'Anonim')" value={formData.residentName} onChange={e => setFormData({...formData, residentName: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                   <select className="w-full p-2 border rounded-lg" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as Complaint['category']})}>
                     <option value="Fasilitas">Fasilitas Umum</option>
                     <option value="Keamanan">Keamanan (Ronda)</option>
                     <option value="Kebersihan">Kebersihan</option>
                     <option value="Sosial">Sosial</option>
                     <option value="Lainnya">Lainnya</option>
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Prioritas</label>
                   <select className="w-full p-2 border rounded-lg" value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value as Complaint['priority']})}>
                     <option value="Rendah">Rendah</option>
                     <option value="Sedang">Sedang</option>
                     <option value="Tinggi">Tinggi (Darurat)</option>
                   </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Detail Aduan</label>
                <textarea required rows={4} className="w-full p-2 border rounded-lg" placeholder="Jelaskan masalah secara rinci..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Batal</button>
                <button type="submit" className="px-4 py-2 bg-pendopo-700 text-white rounded-lg hover:bg-pendopo-800">Kirim Aduan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Complaints;
