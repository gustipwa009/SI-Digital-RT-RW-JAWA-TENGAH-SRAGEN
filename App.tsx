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

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);
  
  // Custom Hook to manage data persistence (Simulating No-Database requirement)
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
    <div className="flex h-screen bg-pattern font-sans text-gray-800">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header Area */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-pendopo-200 flex items-center justify-between px-8 z-10 sticky top-0">
          <div className="flex items-center gap-2 text-sm text-gray-500">
             <span>Balai Desa Digital</span>
             <span>/</span>
             <span className="font-medium text-pendopo-800">{currentPage}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-gray-900">Pak RT 01</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-pendopo-200 border-2 border-pendopo-400 overflow-hidden">
               <img src="https://picsum.photos/100/100" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Content Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8 relative">
           {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default App;
