import React from 'react';
import { Page } from '../types';
import { LayoutGrid, Users, FileText, Wallet, Bot, Home, MessageSquareWarning, LogOut } from 'lucide-react';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate }) => {
  const menuItems = [
    { page: Page.DASHBOARD, label: 'Dashboard', icon: LayoutGrid },
    { page: Page.RESIDENTS, label: 'Data Warga', icon: Users },
    { page: Page.FINANCE, label: 'Keuangan', icon: Wallet },
    { page: Page.LETTERS, label: 'Persuratan', icon: FileText },
    { page: Page.COMPLAINTS, label: 'Aduan Warga', icon: MessageSquareWarning },
    { page: Page.ASSISTANT, label: 'Asisten AI', icon: Bot },
  ];

  return (
    <aside className="w-[280px] bg-white border-r border-slate-100 flex flex-col h-full z-20 transition-all duration-300">
      <div className="p-8 flex items-center gap-4">
        <div className="w-10 h-10 bg-pendopo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-pendopo-600/30">
           <Home className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-serif font-bold text-xl text-slate-900 tracking-tight">SI-PENDOPO</h1>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Desa Digital</p>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
        <p className="px-4 text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Menu Utama</p>
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.page;
            return (
              <li key={item.page}>
                <button
                  onClick={() => onNavigate(item.page)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 group relative overflow-hidden ${
                    isActive 
                      ? 'bg-pendopo-50 text-pendopo-700 font-semibold' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-pendopo-600 rounded-r-full"></div>}
                  <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-pendopo-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  <span className="relative z-10">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-6 border-t border-slate-100">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors group">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Keluar</span>
        </button>
        <p className="text-[10px] text-center text-slate-300 mt-4">
          &copy; 2024 Balai Desa Digital v2.0
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
