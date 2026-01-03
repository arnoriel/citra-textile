import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Phone, MapPin, Instagram, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import fabricsData from '../data.json';
import DetailModal from '../components/DetailModal';

const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const position: [number, number] = [-7.989047, 112.626522];
  
  // Mengambil 4 produk unggulan untuk ditampilkan di Home
  const featuredProducts = fabricsData.slice(0, 4);

  const openModal = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <>
      {/* --- HERO SECTION --- */}
      <header id="home" className="relative h-screen flex items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://img.freepik.com/free-photo/multi-color-fabric-texture-samples_1373-434.jpg?semt=ais_hybrid&w=1920&q=80" 
            alt="Citra Textile Hero" 
            className="w-full h-full object-cover brightness-[0.4] scale-105 animate-slow-zoom"
          />
        </div>
        <div className="relative z-10 max-w-4xl text-white mt-16 px-6">
          <p className="text-citra-gold tracking-[0.4em] uppercase mb-4 text-xs md:text-sm font-bold animate-fade-in-down">
            The Art of Fine Fabric
          </p>
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 leading-tight">
            Weaving Elegance <br /> <span className="italic font-normal">Into Every Thread</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Temukan kemewahan tekstil kelas dunia di Citra Textile. Kami menghadirkan kualitas tanpa kompromi untuk setiap jahitan mahakarya Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/catalog" className="group inline-flex items-center px-8 py-4 bg-citra-gold text-white font-semibold rounded-full hover:bg-yellow-600 transition duration-300 shadow-lg shadow-yellow-900/20">
              Lihat Koleksi <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#contact" className="inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition duration-300">
              Kunjungi Toko
            </a>
          </div>
        </div>
      </header>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-citra-gold/10 rounded-full z-0 group-hover:scale-110 transition-transform duration-700"></div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-slate-100 rounded-xl z-0"></div>
            <img 
              src="https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyNnyjIgfhhFcicZBXz4R94wCtCvSghu3tgLw-jjVy02prUGhCehGhqUJs8_8dzFIE8MqYEIHLBBfmUDw2WlySMFH2IZaBd2PbJ5HUsQRjoMqmQw4Zu2zY23SSQ6nfvQwzgpepwtQ=s1360-w1360-h1020-rw" 
              alt="Shop Interior" 
              className="relative z-10 rounded-2xl shadow-2xl object-cover h-[500px] w-full"
            />
            <div className="absolute bottom-8 left-8 z-20 bg-white p-6 rounded-xl shadow-xl hidden lg:block border-l-4 border-citra-gold">
              <p className="text-4xl font-serif font-bold text-citra-dark">15+</p>
              <p className="text-slate-500 text-sm uppercase tracking-widest">Tahun Pengalaman</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-citra-dark mb-6">
              Dedikasi Kami Pada <span className="italic">Kualitas</span>
            </h2>
            <div className="w-24 h-1.5 bg-citra-gold mb-8"></div>
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
              Berdiri di jantung kota Malang, <strong>Citra Textile</strong> telah menjadi mitra terpercaya bagi para desainer dan pecinta fashion yang mendambakan kesempurnaan.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Kami tidak hanya menjual kain; kami mengkurasi setiap material mulai dari serat hingga pola. Koleksi kami mencakup sutra premium, batik tulis eksklusif, hingga bahan modern berkualitas tinggi yang diimpor langsung dari pusat fashion dunia.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Koleksi Impor Terkurasi",
                "Kualitas Premium Terjamin",
                "Konsultasi Bahan Ahli",
                "Pelayanan Personal",
                "Harga Kompetitif",
                "Pilihan Motif Eksklusif"
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3 text-citra-dark font-medium">
                  <CheckCircle2 className="text-citra-gold w-5 h-5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- PREVIEW CATALOG SECTION --- */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 text-center md:text-left">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-citra-dark mb-4">Koleksi Pilihan</h2>
              <p className="text-slate-500 max-w-xl">Hadirkan sentuhan kemewahan pada setiap rancangan busana Anda dengan material terbaik pilihan kami.</p>
            </div>
            <Link to="/catalog" className="text-citra-gold font-bold flex items-center hover:gap-3 transition-all duration-300 border-b-2 border-transparent hover:border-citra-gold pb-1">
              JELAJAHI SEMUA KATALOG <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((fabric) => (
              <div 
                key={fabric.id} 
                onClick={() => openModal(fabric)}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 cursor-pointer"
              >
                <div className="h-72 overflow-hidden relative">
                  <img 
                    src={fabric.image} 
                    alt={fabric.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                  />
                  <div className="absolute inset-0 bg-citra-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <span className="bg-white text-citra-dark px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      Lihat Detail
                    </span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-citra-dark px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
                      {fabric.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-serif font-bold text-xl text-citra-dark mb-2 group-hover:text-citra-gold transition-colors italic">{fabric.name}</h3>
                  <div className="w-10 h-0.5 bg-citra-gold/30 mx-auto mb-3"></div>
                  <p className="text-citra-gold font-serif font-bold text-lg">{fabric.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT & MAP SECTION --- */}
      <section id="contact" className="relative">
          <div className="grid md:grid-cols-2 h-auto md:min-h-[650px]">
            <div className="bg-citra-dark text-white p-12 lg:p-20 flex flex-col justify-center">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-10 text-white">
                Visit Our <br /> <span className="text-citra-gold italic">Flagship Store</span>
              </h2>
              <div className="space-y-10">
                <div className="flex items-start group">
                  <div className="bg-white/5 p-4 rounded-full mr-6 group-hover:bg-citra-gold/20 transition-colors">
                    <MapPin className="w-6 h-6 text-citra-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-citra-gold uppercase tracking-widest">Alamat</h4>
                    <p className="text-gray-400 leading-relaxed max-w-xs">Jl. Syarif Al-Qodri No.12A, Kasin, Kec. Klojen, Kota Malang, Jawa Timur 65117</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="bg-white/5 p-4 rounded-full mr-6 group-hover:bg-citra-gold/20 transition-colors">
                    <Phone className="w-6 h-6 text-citra-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-citra-gold uppercase tracking-widest">Hubungi Kami</h4>
                    <p className="text-gray-400 font-medium">+62 821-3929-7500</p>
                    <p className="text-gray-500 text-sm mt-1">Setiap Hari (07:30 - 16:15)</p>
                  </div>
                </div>
                 <div className="flex items-start group">
                    <div className="bg-white/5 p-4 rounded-full mr-6 group-hover:bg-citra-gold/20 transition-colors">
                      <Instagram className="w-6 h-6 text-citra-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2 text-citra-gold uppercase tracking-widest">Instagram</h4>
                      <p className="text-gray-400 font-medium hover:text-white cursor-pointer transition-colors">@citratextile_official</p>
                    </div>
                  </div>
              </div>
            </div>
            <div className="h-[450px] md:h-full w-full grayscale-[20%] hover:grayscale-0 transition-all duration-1000 border-l border-white/10">
              <MapContainer center={position} zoom={16} scrollWheelZoom={false} className="h-full w-full">
                <TileLayer
                  attribution='&copy; OpenStreetMap contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                  <Popup>
                    <div className="text-center font-serif">
                      <strong className="text-citra-dark">Citra Textile</strong><br />
                      Pusat Kain Premium Malang
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>
      </section>

      {/* MODAL INTEGRATION */}
      <DetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        product={selectedProduct} 
      />
    </>
  );
};

export default Home;