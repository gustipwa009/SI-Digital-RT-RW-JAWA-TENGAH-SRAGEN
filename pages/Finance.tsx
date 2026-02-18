import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { TrendingUp, TrendingDown, PlusCircle } from 'lucide-react';

interface FinanceProps {
  transactions: Transaction[];
  onAdd: (t: Omit<Transaction, 'id'>) => void;
}

const Finance: React.FC<FinanceProps> = ({ transactions, onAdd }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    amount: 0,
    type: TransactionType.INCOME,
    category: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setIsModalOpen(false);
    setFormData({
        description: '',
        amount: 0,
        type: TransactionType.INCOME,
        category: '',
        date: new Date().toISOString().split('T')[0]
    });
  };

  const income = transactions.filter(t => t.type === TransactionType.INCOME).reduce((acc, curr) => acc + curr.amount, 0);
  const expense = transactions.filter(t => t.type === TransactionType.EXPENSE).reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-serif font-bold text-pendopo-900">Keuangan Desa</h2>
          <p className="text-pendopo-600">Laporan pemasukan dan pengeluaran kas RT/RW.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-pendopo-700 hover:bg-pendopo-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm"
        >
          <PlusCircle className="w-5 h-5" />
          Catat Transaksi
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-emerald-100 flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Pemasukan</p>
            <p className="text-2xl font-bold text-emerald-700">Rp {income.toLocaleString('id-ID')}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-rose-100 flex items-center gap-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-full">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Pengeluaran</p>
            <p className="text-2xl font-bold text-rose-700">Rp {expense.toLocaleString('id-ID')}</p>
          </div>
        </div>
        <div className="bg-pendopo-800 p-6 rounded-xl shadow-md text-white flex items-center justify-between">
          <div>
            <p className="text-sm text-pendopo-200">Saldo Akhir</p>
            <p className="text-3xl font-bold">Rp {(income - expense).toLocaleString('id-ID')}</p>
          </div>
          <div className="opacity-20">
             <TrendingUp className="w-12 h-12" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-pendopo-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-pendopo-50 text-pendopo-900">
            <tr>
              <th className="px-6 py-4">Tanggal</th>
              <th className="px-6 py-4">Keterangan</th>
              <th className="px-6 py-4">Kategori</th>
              <th className="px-6 py-4 text-right">Nominal</th>
              <th className="px-6 py-4 text-center">Tipe</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-600">{new Date(t.date).toLocaleDateString('id-ID')}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{t.description}</td>
                <td className="px-6 py-4 text-gray-500">
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs">{t.category}</span>
                </td>
                <td className="px-6 py-4 text-right font-mono">
                  Rp {t.amount.toLocaleString('id-ID')}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    t.type === TransactionType.INCOME 
                      ? 'bg-emerald-100 text-emerald-700' 
                      : 'bg-rose-100 text-rose-700'
                  }`}>
                    {t.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-pendopo-900">Catat Transaksi</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
                <input required type="date" className="w-full p-2 border rounded-lg" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
                <input required type="text" className="w-full p-2 border rounded-lg" placeholder="Contoh: Iuran Warga" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Tipe</label>
                   <select className="w-full p-2 border rounded-lg" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as TransactionType})}>
                     <option value={TransactionType.INCOME}>Pemasukan</option>
                     <option value={TransactionType.EXPENSE}>Pengeluaran</option>
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Nominal (Rp)</label>
                   <input required type="number" min="0" className="w-full p-2 border rounded-lg" value={formData.amount} onChange={e => setFormData({...formData, amount: parseInt(e.target.value) || 0})} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                <input required type="text" className="w-full p-2 border rounded-lg" placeholder="Contoh: Operasional, Sosial" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Batal</button>
                <button type="submit" className="px-4 py-2 bg-pendopo-700 text-white rounded-lg hover:bg-pendopo-800">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Finance;
