import { Car, Bike, Calendar, Tag, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../lib/utils';

interface VehicleCardProps {
  vehicle: {
    id: string;
    type: 'car' | 'motorcycle';
    brand: string;
    model: string;
    year: number;
    price: number;
    images?: string[];
    isFeatured?: boolean;
  };
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const isCar = vehicle.type === 'car';
  const mainImage = vehicle.images?.[0] || (isCar 
    ? "https://images.unsplash.com/photo-1542362567-b05503f3f507?q=80&w=600&auto=format&fit=crop" 
    : "https://images.unsplash.com/photo-1558981403-c5f91cbba527?q=80&w=600&auto=format&fit=crop");

  return (
    <Link to={`/veiculo/${vehicle.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 h-full"
      >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={mainImage}
          alt={`${vehicle.brand} ${vehicle.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-brand-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            {isCar ? 'Automóvel' : 'Motocicleta'}
          </span>
          {vehicle.isFeatured && (
            <span className="bg-amber-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Destaque
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-1">
              {vehicle.brand} {vehicle.model}
            </h3>
            <p className="text-sm text-gray-500 font-medium">Seminovo Selecionado</p>
          </div>
          <div className="bg-brand-50 p-2 rounded-lg text-brand-600">
            {isCar ? <Car className="w-5 h-5" /> : <Bike className="w-5 h-5" />}
          </div>
        </div>

        <div className="flex items-center gap-4 text-gray-500 text-sm mb-6 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-brand-400" />
            <span className="font-semibold">{vehicle.year}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-brand-400" />
            <span className="font-semibold">Inspecionado</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-brand-500 font-bold uppercase tracking-tighter">Preço Dual</span>
            <p className="text-xl font-bold text-brand-900 leading-none mt-1">
              {formatCurrency(vehicle.price)}
            </p>
          </div>
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-50 text-brand-600 hover:bg-brand-600 hover:text-white transition-all group/btn">
            <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
      </motion.div>
    </Link>
  );
}
