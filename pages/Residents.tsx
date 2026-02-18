import React, { useState } from 'react';
import { Resident, Gender } from '../types';
import { Search, Plus, Trash2, UserCircle } from 'lucide-react';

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
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-pendopo-900">Data Warga</h2>
          <p className="text-pendopo-600">Manajemen data kependudukan RT/RW.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-pendopo-700 hover:bg-pendopo-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-5 h-5" />
          Tambah Warga
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-pendopo-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-3 bg-gray-50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari nama atau NIK..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pendopo-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-pendopo-50 text-pendopo-900 font-medium">
              <tr>
                <th className="px-6 py-4">Nama Lengkap</th>
                <th className="px-6 py-4">NIK</th>
                <th className="px-6 py-4">Jenis Kelamin</th>
                <th className="px-6 py-4">Pekerjaan</th>
                <th className="px-6 py-4">Alamat</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredResidents.length > 0 ? (
                filteredResidents.map((resident) => (
                  <tr key={resident.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-pendopo-100 flex items-center justify-center text-pendopo-700">
                          <UserCircle className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-gray-900">{resident.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-mono text-sm">{resident.nik}</td>
                    <td className="px-6 py-4 text-gray-600">{resident.gender}</td>
                    <td className="px-6 py-4 text-gray-600">{resident.occupation}</td>
                    <td className="px-6 py-4 text-gray-600">{resident.address}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => onDelete(resident.id)}
                        className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    Tidak ada data warga ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-pendopo-900">Tambah Warga Baru</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">NIK</label>
                  <input required type="text" className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-pendopo-500" value={formData.nik} onChange={e => setFormData({...formData, nik: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                  <input required type="text" className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-pendopo-500" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Lahir</label>
                  <input required type="date" className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-pendopo-500" value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kelamin</label>
                  <select className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-pendopo-500" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value as Gender})}>
                    <option value={Gender.MALE}>Laki-laki</option>
                    <option value={Gender.FEMALE}>Perempuan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pekerjaan</label>
                  <input required type="text" className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-pendopo-500" value={formData.occupation} onChange={e => setFormData({...formData, occupation: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
                  <input required type="text" className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-pendopo-500" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Batal</button>
                <button type="submit" className="px-4 py-2 bg-pendopo-700 text-white rounded-lg hover:bg-pendopo-800">Simpan Data</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Residents;
