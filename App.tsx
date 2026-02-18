import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Residents from './pages/Residents';
import Finance from './pages/Finance';
import Letters from './pages/Letters';
import Complaints from './pages/Complaints';
import AiAssistant from './pages/AiAssistant';
import { Page } from './types';
import { useData } from './hooks/useData';
import { Bell, Search } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);
  
  const { 
    residents, addResident, deleteResident,
    transactions, addTransaction,
    letters, addLetter, updateLetterStatus,
    complaints, addComplaint, updateComplaintStatus
  } = useData();

  const renderPage = () => {
    switch (currentPage) {
      case Page.DASHBOARD:
        return <Dashboard residents={residents} transactions={transactions} letters={letters} />;
      case Page.RESIDENTS:
        return <Residents residents={residents} onAdd={addResident} onDelete={deleteResident} />;
      case Page.FINANCE:
        return <Finance transactions={transactions} onAdd={addTransaction} />;
      case Page.LETTERS:
        return <Letters letters={letters} residents={residents} onAdd={addLetter} onUpdateStatus={updateLetterStatus} />;
      case Page.COMPLAINTS:
        return <Complaints complaints={complaints} onAdd={addComplaint} onUpdateStatus={updateComplaintStatus} />;
      case Page.ASSISTANT:
        return <AiAssistant dataContext={{ residents, transactions, letters }} />;
      default:
        return <Dashboard residents={residents} transactions={transactions} letters={letters} />;
    }
  };

  return (
    <div className="flex h-screen bg-modern-pattern font-sans text-slate-800">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Modern Header */}
        <header className="h-20 px-8 flex items-center justify-between z-10">
          <div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight capitalize">
              {currentPage.toLowerCase().replace('_', ' ')}
            </h2>
            <p className="text-sm text-slate-500">Selamat datang kembali, Pak RT.</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Pencarian cepat..." 
                className="pl-10 pr-4 py-2.5 bg-white border-none shadow-sm rounded-full text-sm w-64 focus:ring-2 focus:ring-pendopo-200 outline-none"
              />
            </div>
            
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-500 hover:text-pendopo-600 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="pl-3 border-l border-slate-200 flex items-center gap-3">
                <div className="text-right hidden md:block">
                  <p className="text-sm font-bold text-slate-900">Budi Santoso</p>
                  <p className="text-xs text-slate-500">Ketua RT 01</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-pendopo-100 border-2 border-white shadow-sm overflow-hidden">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Admin" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-8 pb-8 pt-2">
           {renderPage()}
        </div>
      </main>
      <SpeedInsights />
    </div>
  );
};

export default App;
