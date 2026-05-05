import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Gauge, 
  Fuel, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Share2,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatCurrency } from '../lib/utils';
import { toast } from 'react-hot-toast';

export default function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    async function fetchVehicle() {
      if (!id) return;
      try {
        const docRef = doc(db, 'vehicles', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setVehicle({ id: docSnap.id, ...docSnap.data() });
        } else {
          toast.error("Veículo não encontrado.");
          navigate('/estoque');
        }
      } catch (error) {
        console.error(error);
        toast.error("Erro ao carregar detalhes.");
      } finally {
        setLoading(false);
      }
    }
    fetchVehicle();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!vehicle) return null;

  const images = vehicle.images && vehicle.images.length > 0 
    ? vehicle.images 
    : ['https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80'];

  const nextImage = () => setActiveImage((prev) => (prev + 1) % images.length);
  const prevImage = () => setActiveImage((prev) => (prev - 1 + images.length) % images.length);

  const whatsappMessage = `Olá, vim pelo site e tenho interesse no ${vehicle.brand} ${vehicle.model} (${vehicle.year}). Pode me passar mais informações?`;
  const whatsappUrl = `https://wa.me/5587991505454?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb / Back */}
        <button 
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-gray-500 hover:text-brand-600 transition-colors font-bold uppercase tracking-widest text-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Visual section */}
          <div className="space-y-4">
            <div className="relative aspect-[16/10] bg-black rounded-3xl overflow-hidden shadow-2xl group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={images[activeImage]}
                  alt={vehicle.model}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>

              {images.length > 1 && (
                <>
                  <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all opacity-0 group-hover:opacity-100">
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all opacity-0 group-hover:opacity-100">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              <div className="absolute top-4 left-4 flex gap-2">
                 <span className="px-4 py-1.5 bg-brand-600 text-white text-[10px] uppercase font-bold tracking-widest rounded-full shadow-lg">
                  Curadoria Dual
                </span>
                {vehicle.isFeatured && (
                  <span className="px-4 py-1.5 bg-amber-500 text-white text-[10px] uppercase font-bold tracking-widest rounded-full shadow-lg">
                    Destaque
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
              {images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative flex-shrink-0 w-24 aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-brand-600' : 'border-transparent'}`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-brand-600 font-bold uppercase tracking-[0.2em] text-xs mb-1">{vehicle.brand}</p>
                  <h1 className="text-3xl font-black text-gray-900 leading-tight uppercase tracking-tight">{vehicle.model}</h1>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Share2 className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-sm font-bold text-brand-600">R$</span>
                <span className="text-5xl font-black text-gray-900">{formatCurrency(vehicle.price).replace('R$', '')}</span>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Calendar className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Ano</p>
                    <p className="text-sm font-black text-gray-900">{vehicle.year}</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Gauge className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">KM</p>
                    <p className="text-sm font-black text-gray-900">{vehicle.km || '0'} km</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Fuel className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Motor</p>
                    <p className="text-sm font-black text-gray-900">{vehicle.engine || '1.0'}</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <ShieldCheck className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Câmbio</p>
                    <p className="text-sm font-black text-gray-900">{vehicle.transmission || 'Manual'}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid gap-3">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-5 bg-brand-600 hover:bg-brand-700 text-white rounded-2xl font-black uppercase tracking-[0.1em] text-sm transition-all shadow-xl shadow-brand-200"
                >
                  <MessageCircle className="w-5 h-5 fill-current" /> Tenho Interesse (WhatsApp)
                </a>
                <a 
                  href="tel:5587991505454"
                  className="flex items-center justify-center gap-2 w-full py-5 bg-gray-900 hover:bg-black text-white rounded-2xl font-black uppercase tracking-[0.1em] text-sm transition-all"
                >
                  <Phone className="w-5 h-5" /> (87) 99150-5454
                </a>
              </div>
            </div>

            {/* Description Card */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Sobre o Veículo</h3>
               <div className="prose prose-sm text-gray-600 font-medium leading-relaxed">
                  {vehicle.description ? (
                    vehicle.description.split('\n').map((line: string, i: number) => (
                      <p key={i} className="mb-2">{line}</p>
                    ))
                  ) : (
                    <p>Veículo em excelente estado de conservação, revisado e com garantia de procedência Dual Veículos.</p>
                  )}
               </div>
               
               <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4">
                  {(vehicle.features && vehicle.features.length > 0) ? (
                    vehicle.features.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-bold text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-green-500" /> {feature}
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-green-500" /> Vistoria Cautelar
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-green-500" /> Manual e Chave Reserva
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-green-500" /> Garantia Dual
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-green-500" /> IPVA Pago
                      </div>
                    </>
                  )}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
