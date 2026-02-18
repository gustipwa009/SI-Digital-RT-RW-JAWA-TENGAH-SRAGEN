import React from 'react';
import { Page } from '../types';
import { LayoutDashboard, Users, FileText, Wallet, Bot, Home, MessageSquareWarning } from 'lucide-react';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate }) => {
  const menuItems = [
    { page: Page.DASHBOARD, label: 'Beranda', icon: LayoutDashboard },
    { page: Page.RESIDENTS, label: 'Data Warga', icon: Users },
    { page: Page.FINANCE, label: 'Kas & Keuangan', icon: Wallet },
    { page: Page.LETTERS, label: 'Persuratan', icon: FileText },
    { page: Page.COMPLAINTS, label: 'Aduan Warga', icon: MessageSquareWarning },
    { page: Page.ASSISTANT, label: 'Asisten Pintar', icon: Bot },
  ];

  return (
    <aside className="w-64 bg-pendopo-900 text-pendopo-50 flex flex-col h-full shadow-2xl z-20">
      <div className="p-6 border-b border-pendopo-800 flex items-center gap-3">
        <div className="bg-pendopo-100 p-2 rounded-lg">
           <Home className="text-pendopo-900 w-6 h-6" />
        </div>
        <div>
          <h1 className="font-serif font-bold text-xl tracking-wide">SI-PENDOPO</h1>
          <p className="text-xs text-pendopo-300">RT 01 / RW 01</p>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.page;
            return (
              <li key={item.page}>
                <button
                  onClick={() => onNavigate(item.page)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group ${
                    isActive 
                      ? 'bg-pendopo-700 text-white shadow-lg' 
                      : 'hover:bg-pendopo-800 text-pendopo-200'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-pendopo-100' : 'text-pendopo-400 group-hover:text-pendopo-200'}`} />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-pendopo-800 bg-pendopo-950/50">
        <p className="text-xs text-center text-pendopo-400">
          &copy; 2024 Balai Desa Digital
          <br />Versi 1.1.0 (Offline Mode)
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
