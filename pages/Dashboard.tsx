import React from 'react';
import { Resident, Transaction, LetterRequest, TransactionType, Gender } from '../types';
import { Users, Wallet, FileText, AlertCircle } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

interface DashboardProps {
  residents: Resident[];
  transactions: Transaction[];
  letters: LetterRequest[];
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType; color: string; subtext: string }> = ({ title, value, icon: Icon, color, subtext }) => (
  <div className="bg-white rounded-xl shadow-sm border border-pendopo-100 p-6 flex items-start justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
    <div className={`absolute top-0 left-0 w-full h-1 ${color}`}></div>
    <div>
      <p className="text-pendopo-500 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-serif font-bold text-pendopo-900">{value}</h3>
      <p className="text-xs text-gray-500 mt-2">{subtext}</p>
    </div>
    <div className={`p-3 rounded-lg bg-gray-50 ${color.replace('bg-', 'text-')}`}>
      <Icon className="w-6 h-6" />
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ residents, transactions, letters }) => {
  const totalBalance = transactions.reduce((acc, curr) => 
    curr.type === TransactionType.INCOME ? acc + curr.amount : acc - curr.amount, 0
  );

  const pendingLetters = letters.filter(l => l.status === 'Pending').length;
  
  // Chart Data Preparation
  const genderData = [
    { name: 'Laki-laki', value: residents.filter(r => r.gender === Gender.MALE).length },
    { name: 'Perempuan', value: residents.filter(r => r.gender === Gender.FEMALE).length },
  ];
  const GENDER_COLORS = ['#b16342', '#d4af37'];

  // Income vs Expense Data
  const financeData = [
    { name: 'Pemasukan', amount: transactions.filter(t => t.type === TransactionType.INCOME).reduce((acc, curr) => acc + curr.amount, 0) },
    { name: 'Pengeluaran', amount: transactions.filter(t => t.type === TransactionType.EXPENSE).reduce((acc, curr) => acc + curr.amount, 0) },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-serif font-bold text-pendopo-900">Dashboard Desa</h2>
          <p className="text-pendopo-600">Ringkasan statistik dan aktivitas terkini.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-pendopo-200">
          <span className="text-sm font-medium text-gray-500">Tanggal: </span>
          <span className="text-pendopo-800 font-semibold">{new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Penduduk" 
          value={residents.length.toString()} 
          icon={Users} 
          color="bg-emerald-600"
          subtext="Warga terdaftar"
        />
        <StatCard 
          title="Saldo Kas" 
          value={`Rp ${totalBalance.toLocaleString('id-ID')}`} 
          icon={Wallet} 
          color="bg-blue-600"
          subtext="Update terkini"
        />
        <StatCard 
          title="Surat Pending" 
          value={pendingLetters.toString()} 
          icon={FileText} 
          color="bg-orange-500"
          subtext="Perlu diproses"
        />
        <StatCard 
          title="Kegiatan" 
          value="2" 
          icon={AlertCircle} 
          color="bg-purple-600"
          subtext="Agenda bulan ini"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Demographics Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-pendopo-100">
          <h3 className="text-lg font-bold text-pendopo-900 mb-6 border-b border-gray-100 pb-2">Demografi Warga</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={GENDER_COLORS[index % GENDER_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
             {genderData.map((entry, index) => (
               <div key={index} className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: GENDER_COLORS[index] }}></div>
                 <span className="text-sm text-gray-600">{entry.name}: {entry.value}</span>
               </div>
             ))}
          </div>
        </div>

        {/* Finance Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-pendopo-100">
          <h3 className="text-lg font-bold text-pendopo-900 mb-6 border-b border-gray-100 pb-2">Ringkasan Keuangan</h3>
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={financeData}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} />
                 <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `Rp${value/1000}k`} />
                 <Tooltip formatter={(value: number) => `Rp ${value.toLocaleString('id-ID')}`} />
                 <Bar dataKey="amount" fill="#934e38" radius={[4, 4, 0, 0]} barSize={50} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
