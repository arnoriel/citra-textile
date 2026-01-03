import React from 'react';
import { X, MessageCircle } from 'lucide-react';

interface Fabric {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  desc: string;
}

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Fabric | null;
}

const DetailModal: React.FC<DetailModalProps> = ({ isOpen, onClose, product }) => {
  if (!isOpen || !product) return null;

  // Fungsi untuk kirim pesan WA otomatis sesuai request
  const handleWhatsApp = () => {
    const phoneNumber = "6282139297500";
    const message = `Halo, apakah bahan kain ${product.name} ini masih tersedia? Saya berminat untuk memesan`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop dengan efek blur */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        
        {/* Close Button Mobile */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 z-10 bg-white/90 p-2 rounded-full md:hidden text-slate-800 shadow-lg"
        >
          <X size={20} />
        </button>

        {/* Image Side */}
        <div className="w-full md:w-1/2 h-72 md:h-[500px] relative">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>

        {/* Info Side */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col bg-white">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-citra-gold font-bold text-xs tracking-[0.2em] uppercase mb-2 block">
                {product.category}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-citra-dark leading-tight">
                {product.name}
              </h2>
            </div>
            {/* Close Button Desktop */}
            <button 
              onClick={onClose} 
              className="hidden md:block text-slate-400 hover:text-citra-dark transition-colors p-1"
            >
              <X size={28} />
            </button>
          </div>

          <div className="w-16 h-1 bg-citra-gold mb-6"></div>

          <div className="flex-1 overflow-y-auto pr-2 no-scrollbar mb-6">
            <p className="text-slate-600 leading-relaxed text-lg">
              {product.desc}
            </p>
          </div>

          <div className="mt-auto border-t border-slate-100 pt-6">
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-slate-400 text-sm">Harga:</span>
              <p className="text-3xl font-bold text-citra-dark">
                {product.price}
              </p>
            </div>

            <button 
              onClick={handleWhatsApp}
              className="group w-full bg-[#25D366] text-white py-4 rounded-xl font-bold hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-3 shadow-xl shadow-green-200 active:scale-[0.98]"
            >
              <MessageCircle size={24} className="group-hover:animate-bounce" />
              Pesan via WhatsApp
            </button>
            <p className="text-[10px] text-center text-slate-400 mt-4 uppercase tracking-widest font-medium">
              Real-time Stock Inquiry
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
