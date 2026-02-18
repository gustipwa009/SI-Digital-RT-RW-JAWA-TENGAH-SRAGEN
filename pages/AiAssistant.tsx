import React, { useState } from 'react';
import { generateAssistantResponse } from '../services/geminiService';
import { Bot, Send, Loader2, Copy } from 'lucide-react';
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
    { role: 'ai', content: 'Sugeng Rawuh. Saya adalah Asisten Digital RT/RW Anda. Ada yang bisa saya bantu? Saya bisa membantu membuat draf pengumuman kerja bakti, surat undangan rapat, atau menganalisis data desa.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsLoading(true);

    // Prepare context summary for the AI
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
    alert("Teks berhasil disalin!");
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
       <div className="mb-6">
          <h2 className="text-3xl font-serif font-bold text-pendopo-900 flex items-center gap-3">
             <Bot className="w-8 h-8 text-pendopo-600" />
             Asisten Pak Carik
          </h2>
          <p className="text-pendopo-600">Konsultasi AI untuk administrasi dan surat-menyurat desa.</p>
        </div>

        <div className="flex-1 bg-white rounded-xl shadow-sm border border-pendopo-200 flex flex-col overflow-hidden">
           {/* Chat Area */}
           <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-stone-50">
             {messages.map((msg, idx) => (
               <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                 <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
                   msg.role === 'user' 
                     ? 'bg-pendopo-700 text-white rounded-br-none' 
                     : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                 }`}>
                   <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                   {msg.role === 'ai' && (
                     <button 
                        onClick={() => copyToClipboard(msg.content)}
                        className="mt-3 flex items-center gap-1 text-xs text-pendopo-600 hover:text-pendopo-800 font-medium"
                     >
                       <Copy className="w-3 h-3" /> Salin Teks
                     </button>
                   )}
                 </div>
               </div>
             ))}
             {isLoading && (
               <div className="flex justify-start">
                 <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm border border-gray-200 flex items-center gap-2">
                   <Loader2 className="w-5 h-5 animate-spin text-pendopo-600" />
                   <span className="text-gray-500 text-sm">Sedang mengetik...</span>
                 </div>
               </div>
             )}
           </div>

           {/* Input Area */}
           <div className="p-4 bg-white border-t border-gray-200">
             <div className="flex gap-3">
               <input 
                 type="text" 
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                 placeholder="Ketik perintah (contoh: 'Buatkan undangan kerja bakti untuk hari Minggu')"
                 className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pendopo-500"
               />
               <button 
                 onClick={handleSend}
                 disabled={isLoading || !input.trim()}
                 className="bg-pendopo-700 hover:bg-pendopo-800 disabled:bg-gray-300 text-white rounded-xl px-6 py-3 transition-colors"
               >
                 <Send className="w-5 h-5" />
               </button>
             </div>
             <p className="text-xs text-center text-gray-400 mt-2">
               AI dapat membuat kesalahan. Mohon periksa kembali hasil yang diberikan.
             </p>
           </div>
        </div>
    </div>
  );
};

export default AiAssistant;
