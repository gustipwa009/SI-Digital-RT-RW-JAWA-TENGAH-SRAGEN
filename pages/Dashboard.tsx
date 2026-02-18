import React from 'react';
import { Resident, Transaction, LetterRequest, TransactionType, Gender } from '../types';
import { Users, Wallet, FileText, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';

interface DashboardProps {
  residents: Resident[];
  transactions: Transaction[];
  letters: LetterRequest[];
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType; trend?: string; trendUp?: boolean }> = ({ title, value, icon: Icon, trend, trendUp }) => (
  <div className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-lg transition-all duration-300 border border-slate-100 group">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-slate-50 rounded-2xl text-slate-600 group-hover:bg-pendopo-50 group-hover:text-pendopo-600 transition-colors">
        <Icon className="w-6 h-6" />
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
          {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trend}
        </div>
      )}
    </div>
    <div>
      <h3 className="text-3xl font-bold text-slate-900 tracking-tight mb-1">{value}</h3>
      <p className="text-sm font-medium text-slate-500">{title}</p>
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ residents, transactions, letters }) => {
  const totalBalance = transactions.reduce((acc, curr) => 
    curr.type === TransactionType.INCOME ? acc + curr.amount : acc - curr.amount, 0
  );

  const pendingLetters = letters.filter(l => l.status === 'Pending').length;
  
  // Chart Data
  const genderData = [
    { name: 'Laki-laki', value: residents.filter(r => r.gender === Gender.MALE).length },
    { name: 'Perempuan', value: residents.filter(r => r.gender === Gender.FEMALE).length },
  ];
  const GENDER_COLORS = ['#bf7d5b', '#e2e8f0'];

  // Income vs Expense Data (Dummy timeline)
  const financeData = [
    { name: 'Jan', amount: 1200000 },
    { name: 'Feb', amount: 1900000 },
    { name: 'Mar', amount: 1500000 },
    { name: 'Apr', amount: 2200000 },
    { name: 'Mei', amount: transactions.filter(t => t.type === TransactionType.INCOME).reduce((acc, curr) => acc + curr.amount, 0) },
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Penduduk" 
          value={residents.length.toString()} 
          icon={Users} 
          trend="2.5%" 
          trendUp={true}
        />
        <StatCard 
          title="Saldo Kas" 
          value={`Rp ${(totalBalance/1000).toFixed(0)}rb`} 
          icon={Wallet} 
          trend="12%" 
          trendUp={true}
        />
        <StatCard 
          title="Surat Diproses" 
          value={pendingLetters.toString()} 
          icon={FileText} 
        />
        <StatCard 
          title="Aktivitas" 
          value="85%" 
          icon={Activity} 
          trend="Stable"
          trendUp={true}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-soft border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Arus Kas Bulanan</h3>
              <p className="text-sm text-slate-500">Overview pendapatan kas desa tahun 2024</p>
            </div>
            <select className="bg-slate-50 border-none text-sm font-medium text-slate-600 rounded-lg px-3 py-2 outline-none">
              <option>6 Bulan Terakhir</option>
              <option>Tahun Ini</option>
            </select>
          </div>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={financeData}>
                 <defs>
                   <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#bf7d5b" stopOpacity={0.2}/>
                     <stop offset="95%" stopColor="#bf7d5b" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} tickFormatter={(val) => `${val/1000}k`} />
                 <Tooltip 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)'}}
                    formatter={(value: number) => `Rp ${value.toLocaleString('id-ID')}`} 
                 />
                 <Area type="monotone" dataKey="amount" stroke="#bf7d5b" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
               </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* Side Chart */}
        <div className="bg-white p-8 rounded-3xl shadow-soft border border-slate-100 flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Demografi</h3>
          <p className="text-sm text-slate-500 mb-8">Perbandingan gender penduduk</p>
          
          <div className="flex-1 min-h-[200px] relative">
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
                  cornerRadius={6}
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={GENDER_COLORS[index]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
               <span className="text-3xl font-bold text-slate-800">{residents.length}</span>
               <span className="text-xs text-slate-400 font-medium uppercase">Total</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-4">
             {genderData.map((entry, index) => (
               <div key={index} className="flex flex-col items-center p-3 bg-slate-50 rounded-2xl">
                 <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: GENDER_COLORS[index] }}></div>
                    <span className="text-xs font-medium text-slate-500">{entry.name}</span>
                 </div>
                 <span className="text-lg font-bold text-slate-800">{entry.value}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
