import React, { useState } from 'react';
import { Resident, Gender } from '../types';
import { Search, Plus, Trash2, MoreHorizontal, Filter } from 'lucide-react';

interface ResidentsProps {
  residents: Resident[];
  onAdd: (resident: Omit<Resident, 'id'>) => void;
  onDelete: (id: string) => void;
}

const Residents: React.FC<ResidentsProps> = ({ residents, onAdd, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [formData, setFormData] = useState({
    nik: '',
    name: '',
    birthDate: '',
    gender: Gender.MALE,
    address: '',
    occupation: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setIsModalOpen(false);
    setFormData({
      nik: '',
      name: '',
      birthDate: '',
      gender: Gender.MALE,
      address: '',
      occupation: '',
    });
  };

  const filteredResidents = residents.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.nik.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Data Penduduk</h2>
          <p className="text-slate-500 mt-1">Kelola data warga dengan mudah dan cepat.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2 font-medium shadow-sm">
             <Filter className="w-4 h-4" /> Filter
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-pendopo-600 hover:bg-pendopo-700 text-white px-5 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-pendopo-600/30 transition-all transform hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5" />
            Warga Baru
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-soft border border-slate-100 overflow-hidden">
        {/* Modern Toolbar */}
        <div className="p-6 border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari nama, NIK, atau alamat..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-pendopo-200 outline-none transition-all"
            />
          </div>
        </div>

        {/* Modern Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 text-slate-500 font-semibold text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 rounded-tl-2xl">Warga</th>
                <th className="px-6 py-4">Informasi Pribadi</th>
                <th className="px-6 py-4">Pekerjaan</th>
                <th className="px-6 py-4">Alamat Domisili</th>
                <th className="px-6 py-4 rounded-tr-2xl text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredResidents.length > 0 ? (
                filteredResidents.map((resident) => (
                  <tr key={resident.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-pendopo-100 text-pendopo-700 flex items-center justify-center font-bold text-sm">
                          {resident.name.charAt(0)}
                        </div>
                        <div>
                           <div className="font-bold text-slate-900">{resident.name}</div>
                           <div className="text-xs text-slate-400 font-mono">{resident.nik}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex flex-col gap-1">
                          <span className={`inline-flex w-fit px-2.5 py-0.5 rounded-full text-xs font-medium ${resident.gender === Gender.MALE ? 'bg-blue-50 text-blue-600' : 'bg-pink-50 text-pink-600'}`}>
                            {resident.gender}
                          </span>
                          <span className="text-xs text-slate-500">{new Date(resident.birthDate).toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'})}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-sm font-medium">{resident.occupation}</td>
                    <td className="px-6 py-4 text-slate-500 text-sm max-w-xs truncate">{resident.address}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => onDelete(resident.id)}
                        className="text-slate-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus Data"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-3">
                       <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center">
                          <Search className="w-6 h-6 text-slate-300" />
                       </div>
                       <p>Data tidak ditemukan</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform transition-all scale-100">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                 <h3 className="text-xl font-bold text-slate-900">Tambah Warga</h3>
                 <p className="text-sm text-slate-500">Lengkapi data diri warga baru.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white shadow-sm text-slate-400 hover:text-slate-600 transition-colors">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Nomor Induk Kependudukan (NIK)</label>
                  <input required type="text" className="w-full p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-pendopo-500 outline-none transition-all" placeholder="16 digit NIK" value={formData.nik} onChange={e => setFormData({...formData, nik: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Nama Lengkap</label>
                  <input required type="text" className="w-full p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-pendopo-500 outline-none transition-all" placeholder="Sesuai KTP" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Tanggal Lahir</label>
                  <input required type="date" className="w-full p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-pendopo-500 outline-none transition-all" value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Jenis Kelamin</label>
                  <div className="flex gap-4">
                     {Object.values(Gender).map((g) => (
                        <label key={g} className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${formData.gender === g ? 'border-pendopo-500 bg-pendopo-50 text-pendopo-700' : 'border-slate-100 hover:border-slate-200'}`}>
                           <input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={() => setFormData({...formData, gender: g as Gender})} className="hidden" />
                           <span className="font-medium">{g}</span>
                        </label>
                     ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Pekerjaan</label>
                  <input required type="text" className="w-full p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-pendopo-500 outline-none transition-all" value={formData.occupation} onChange={e => setFormData({...formData, occupation: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Alamat Lengkap</label>
                  <input required type="text" className="w-full p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-pendopo-500 outline-none transition-all" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl font-medium transition-colors">Batal</button>
                <button type="submit" className="px-6 py-2.5 bg-pendopo-600 text-white rounded-xl hover:bg-pendopo-700 font-medium shadow-lg shadow-pendopo-600/20 transition-all">Simpan Data</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Residents;
