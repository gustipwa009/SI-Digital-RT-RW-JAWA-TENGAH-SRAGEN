import React, { useState } from 'react';
import { generateAssistantResponse } from '../services/geminiService';
import { Bot, Send, Loader2, Copy, Sparkles, User } from 'lucide-react';
import { Resident, Transaction, LetterRequest } from '../types';

interface AiAssistantProps {
  dataContext: {
    residents: Resident[];
    transactions: Transaction[];
    letters: LetterRequest[];
  }
}

const AiAssistant: React.FC<AiAssistantProps> = ({ dataContext }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([
    { role: 'ai', content: 'Sugeng Rawuh. Saya Asisten Digital Desa siap membantu Anda mengelola data, membuat surat, atau sekadar berdiskusi tentang kegiatan desa.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsLoading(true);

    const contextSummary = `
      Jumlah Warga: ${dataContext.residents.length}.
      Saldo Kas Saat Ini: Rp ${dataContext.transactions.reduce((acc, t) => t.type === 'Pemasukan' ? acc + t.amount : acc - t.amount, 0).toLocaleString('id-ID')}.
      Surat Pending: ${dataContext.letters.filter(l => l.status === 'Pending').length}.
      Contoh Nama Warga: ${dataContext.residents.slice(0, 3).map(r => r.name).join(', ')}.
    `;

    const response = await generateAssistantResponse(userMsg, contextSummary);
    
    setMessages(prev => [...prev, { role: 'ai', content: response }]);
    setIsLoading(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
       <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
               Asisten Cerdas
               <span className="px-2 py-0.5 rounded-full bg-pendopo-100 text-pendopo-700 text-xs font-bold border border-pendopo-200">BETA</span>
            </h2>
            <p className="text-slate-500 mt-1">Konsultasi otomatis berbasis AI untuk administrasi desa.</p>
          </div>
        </div>

        <div className="flex-1 bg-white rounded-3xl shadow-soft border border-slate-100 flex flex-col overflow-hidden relative">
           {/* Decorative Background */}
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/subtle-white-feathers.png')] opacity-5 pointer-events-none"></div>

           {/* Chat Area */}
           <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
             {messages.map((msg, idx) => (
               <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                 {msg.role === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pendopo-500 to-pendopo-700 flex items-center justify-center text-white shadow-lg shadow-pendopo-500/20 shrink-0">
                       <Bot className="w-5 h-5" />
                    </div>
                 )}
                 <div className={`max-w-[75%] rounded-2xl p-5 shadow-sm relative group ${
                   msg.role === 'user' 
                     ? 'bg-slate-900 text-white rounded-br-none' 
                     : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                 }`}>
                   <p className="whitespace-pre-wrap leading-relaxed text-sm">{msg.content}</p>
                   {msg.role === 'ai' && (
                     <button 
                        onClick={() => copyToClipboard(msg.content)}
                        className="absolute top-2 right-2 p-1.5 bg-slate-50 text-slate-400 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:text-pendopo-600 hover:bg-pendopo-50"
                        title="Salin"
                     >
                       <Copy className="w-3.5 h-3.5" />
                     </button>
                   )}
                 </div>
                 {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                       <User className="w-5 h-5" />
                    </div>
                 )}
               </div>
             ))}
             {isLoading && (
               <div className="flex justify-start gap-4">
                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pendopo-500 to-pendopo-700 flex items-center justify-center text-white shrink-0">
                    <Sparkles className="w-4 h-4" />
                 </div>
                 <div className="bg-white px-5 py-4 rounded-2xl rounded-bl-none shadow-sm border border-slate-100 flex items-center gap-2">
                   <Loader2 className="w-4 h-4 animate-spin text-pendopo-600" />
                   <span className="text-slate-400 text-sm font-medium">Sedang berpikir...</span>
                 </div>
               </div>
             )}
           </div>

           {/* Input Area */}
           <div className="p-4 bg-white border-t border-slate-100">
             <div className="flex gap-2 relative">
               <input 
                 type="text" 
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                 placeholder="Ketik pesan Anda disini..."
                 className="flex-1 bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-pendopo-200 focus:bg-white outline-none transition-all placeholder:text-slate-400"
               />
               <button 
                 onClick={handleSend}
                 disabled={isLoading || !input.trim()}
                 className="absolute right-2 top-2 bottom-2 aspect-square bg-pendopo-600 hover:bg-pendopo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl transition-all flex items-center justify-center shadow-lg shadow-pendopo-600/20"
               >
                 <Send className="w-5 h-5" />
               </button>
             </div>
             <p className="text-[10px] text-center text-slate-400 mt-3 flex items-center justify-center gap-1">
               <Sparkles className="w-3 h-3" />
               Didukung oleh Google Gemini AI
             </p>
           </div>
        </div>
    </div>
  );
};

export default AiAssistant;
