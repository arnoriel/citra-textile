import { useState } from 'react';
import fabricsData from '../data.json';
import DetailModal from '../components/DetailModal';
import { Search, Filter } from 'lucide-react';

const Catalog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = ['All', ...new Set(fabricsData.map(item => item.category))];

  const filteredProducts = fabricsData.filter(product => {
    const matchCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const openModal = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header Catalog */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-citra-dark mb-3">
            Katalog Lengkap
          </h1>
          <p className="text-slate-500 text-sm md:text-base">Temukan bahan terbaik untuk karya masterpiece Anda.</p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 justify-between items-center bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-100">
          
          {/* Category Filter */}
          <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 w-full md:w-auto scrollbar-hide no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat 
                    ? 'bg-citra-dark text-white shadow-md' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Cari kain..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-citra-gold/50 text-sm"
            />
          </div>
        </div>

        {/* Grid Products - Berubah ke grid-cols-2 di Mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((fabric) => (
              <div 
                key={fabric.id} 
                onClick={() => openModal(fabric)}
                className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 cursor-pointer"
              >
                <div className="h-40 sm:h-64 overflow-hidden relative">
                  <img 
                    src={fabric.image} 
                    alt={fabric.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                  {/* Overlay (Hidden on Mobile for cleaner look, shows on desktop hover) */}
                  <div className="hidden md:flex absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center">
                    <span className="bg-white/90 text-citra-dark px-4 py-2 rounded-full text-sm font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      Lihat Detail
                    </span>
                  </div>
                  {/* Category Tag */}
                  <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-white/90 px-2 py-0.5 md:px-3 md:py-1 text-[8px] md:text-xs font-bold uppercase tracking-wider rounded text-citra-dark shadow-sm">
                    {fabric.category}
                  </div>
                </div>
                <div className="p-3 md:p-6">
                  <h3 className="text-sm md:text-xl font-serif font-bold text-citra-dark mb-1 md:mb-2 group-hover:text-citra-gold transition-colors line-clamp-1">
                    {fabric.name}
                  </h3>
                  <p className="text-citra-gold font-bold text-xs md:text-lg">{fabric.price}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-slate-400">
              <Filter className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Produk tidak ditemukan.</p>
            </div>
          )}
        </div>
      </div>

      <DetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        product={selectedProduct} 
      />
    </div>
  );
};

export default Catalog;