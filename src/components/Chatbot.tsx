import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, RotateCcw, Sparkles } from 'lucide-react';
import { getSmartResponse, type ChatMessage } from '../utils/ailogic';
import fabricsData from '../data.json';
import DetailModal from './DetailModal';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Halo! Saya asisten Citra Textile. Butuh rekomendasi kain untuk apa hari ini?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await getSmartResponse(input, messages);
    
    const assistantMsg: ChatMessage = { 
      role: 'assistant', 
      content: response.text,
      fabricIds: response.fabricIds 
    };
    
    setMessages(prev => [...prev, assistantMsg]);
    setIsLoading(false);
  };

  const resetChat = () => {
    setMessages([{ role: 'assistant', content: 'Halo! Saya asisten Citra Textile. Butuh rekomendasi kain untuk apa hari ini?' }]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] font-sans">
      {/* Tombol Floating */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-citra-dark text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center relative border-2 border-citra-gold/30"
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
        {!isOpen && <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-citra-gold opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-citra-gold"></span>
        </span>}
      </button>

      {/* Box Chat */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] sm:w-[400px] h-[550px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-fade-in-up">
          
          {/* Header */}
          <div className="bg-citra-dark p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <div className="bg-citra-gold p-1.5 rounded-lg">
                <Sparkles size={18} className="text-citra-dark" />
              </div>
              <div>
                <h3 className="font-bold text-sm">Citra Assistant</h3>
                <p className="text-[10px] text-citra-gold">Online | AI Powered</p>
              </div>
            </div>
            <button onClick={resetChat} title="Reset Chat" className="p-2 hover:bg-white/10 rounded-full transition">
              <RotateCcw size={16} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-citra-dark text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
                }`}>
                  {msg.content}
                  
                  {/* Rekomendasi Produk dalam Chat */}
                  {msg.fabricIds && msg.fabricIds.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {msg.fabricIds.map(id => {
                        const product = fabricsData.find(f => f.id === id);
                        if (!product) return null;
                        return (
                          <div key={id} className="flex items-center gap-3 p-2 bg-slate-100 rounded-lg border border-slate-200 group">
                            <img src={product.image} className="w-12 h-12 rounded object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-xs truncate">{product.name}</p>
                              <p className="text-[10px] text-citra-gold">{product.price}</p>
                            </div>
                            <button 
                              onClick={() => setSelectedProduct(product)}
                              className="text-[10px] font-bold text-citra-dark hover:text-citra-gold underline"
                            >
                              Detail
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl border border-slate-200 flex gap-1">
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Tanya kain ke AI..."
              className="flex-1 text-sm bg-slate-100 border-none rounded-full px-4 py-2 focus:ring-2 focus:ring-citra-gold"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="bg-citra-dark text-white p-2 rounded-full hover:bg-citra-gold transition-colors disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Integrasi Detail Modal */}
      <DetailModal 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        product={selectedProduct} 
      />
    </div>
  );
};

export default Chatbot;