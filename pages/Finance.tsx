import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { TrendingUp, TrendingDown, PlusCircle, Wallet } from 'lucide-react';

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
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Laporan Keuangan</h2>
          <p className="text-slate-500 mt-1">Transparansi kas RT/RW untuk warga.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-slate-900/20 transition-all"
        >
          <PlusCircle className="w-5 h-5" />
          Catat Transaksi
        </button>
      </div>

      {/* Modern Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-soft border border-slate-100 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <TrendingUp className="w-20 h-20 text-emerald-600" />
           </div>
           <p className="text-sm font-medium text-slate-500 mb-1">Total Pemasukan</p>
           <h3 className="text-3xl font-bold text-slate-800">Rp {income.toLocaleString('id-ID')}</h3>
           <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
              <TrendingUp className="w-3 h-3" /> +12.5% bln ini
           </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-soft border border-slate-100 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <TrendingDown className="w-20 h-20 text-rose-600" />
           </div>
           <p className="text-sm font-medium text-slate-500 mb-1">Total Pengeluaran</p>
           <h3 className="text-3xl font-bold text-slate-800">Rp {expense.toLocaleString('id-ID')}</h3>
           <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold">
              <TrendingDown className="w-3 h-3" /> terkendali
           </div>
        </div>

        <div className="bg-gradient-to-br from-pendopo-600 to-pendopo-800 p-6 rounded-3xl shadow-xl shadow-pendopo-600/30 text-white relative overflow-hidden">
           <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
           <div className="flex items-center gap-3 mb-2 opacity-80">
              <Wallet className="w-5 h-5" />
              <span className="text-sm font-medium">Sisa Saldo Kas</span>
           </div>
           <h3 className="text-4xl font-bold tracking-tight mb-2">Rp {(income - expense).toLocaleString('id-ID')}</h3>
           <p className="text-sm opacity-60">Update terakhir: Hari ini</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-soft border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-900">Riwayat Transaksi</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Detail Transaksi</th>
              <th className="px-6 py-4">Kategori</th>
              <th className="px-6 py-4 text-right">Nominal</th>
              <th className="px-6 py-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {transactions.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                     <span className="font-bold text-slate-900">{t.description}</span>
                     <span className="text-xs text-slate-400">{new Date(t.date).toLocaleDateString('id-ID', {weekday: 'long', day:'numeric', month:'long'})}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">{t.category}</span>
                </td>
                <td className={`px-6 py-4 text-right font-mono font-medium ${t.type === TransactionType.INCOME ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {t.type === TransactionType.INCOME ? '+' : '-'} Rp {t.amount.toLocaleString('id-ID')}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                    t.type === TransactionType.INCOME 
                      ? 'bg-emerald-50 border-emerald-100 text-emerald-700' 
                      : 'bg-rose-50 border-rose-100 text-rose-700'
                  }`}>
                    {t.type === TransactionType.INCOME ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {t.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md transform transition-all">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">Transaksi Baru</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Tipe</label>
                    <select className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as TransactionType})}>
                       <option value={TransactionType.INCOME}>Pemasukan</option>
                       <option value={TransactionType.EXPENSE}>Pengeluaran</option>
                     </select>
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Tanggal</label>
                    <input required type="date" className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                 </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Nominal (Rp)</label>
                <input required type="number" min="0" className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none text-lg font-mono" value={formData.amount} onChange={e => setFormData({...formData, amount: parseInt(e.target.value) || 0})} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Keterangan</label>
                <input required type="text" className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none" placeholder="Uraian transaksi..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Kategori</label>
                <input required type="text" className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-pendopo-500 outline-none" placeholder="Misal: Operasional, Pembangunan" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl font-medium">Batal</button>
                <button type="submit" className="px-5 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 font-medium shadow-lg">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Finance;
