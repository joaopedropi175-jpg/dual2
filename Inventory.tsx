import { Search, SlidersHorizontal, Car, Bike, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState, useMemo } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import VehicleCard from '../components/ui/VehicleCard';
import { formatCurrency } from '../lib/utils';

interface InventoryProps {
  type: 'car' | 'motorcycle';
}

export default function Inventory({ type }: InventoryProps) {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const commonModels = type === 'car' 
    ? ["Civic", "Corolla", "HB20", "Onix", "Gol", "Renegade", "Compass", "Hilux", "S10", "Palio", "Ka", "Tracker", "Argo", "Mobi", "Polo"]
    : ["CG 160", "Biz", "NXR 160 Bros", "XRE 300", "Fazer 250", "Lander", "Pop 110i", "Twister", "Hornet", "BMW GS", "PCX", "Elite 125", "NMAX", "Vulcan S"];

  const commonBrands = type === 'car'
    ? ["Toyota", "Honda", "Volkswagen", "Fiat", "Chevrolet", "Hyundai", "Jeep", "Ford", "Renault", "Nissan", "Caoa Cherry", "Mitsubishi", "Peugeot", "Citroën", "BMW"]
    : ["Honda", "Yamaha", "BMW", "Kawasaki", "Suzuki", "Triumph", "Dafra", "KTM", "Ducati", "Harley-Davidson", "Royal Enfield", "Shineray"];

  const [selectedModel, setSelectedModel] = useState("");

  useEffect(() => {
    const fetchVehicles = async () => {
      setLoading(true);
      try {
        const q = query(
          collection(db, 'vehicles'),
          where('type', '==', type),
          where('status', '==', 'available')
        );
        const snap = await getDocs(q);
        setVehicles(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Error fetching vehicles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, [type]);

  const brands = useMemo(() => {
    const b = Array.from(new Set(vehicles.map(v => v.brand)));
    return b.sort();
  }, [vehicles]);

  const years = useMemo(() => {
    const y = Array.from(new Set(vehicles.map(v => v.year.toString())));
    return y.sort((a, b) => (b as string).localeCompare(a as string));
  }, [vehicles]);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter(v => {
      const matchesSearch = (v.brand + " " + v.model).toLowerCase().includes(search.toLowerCase());
      const matchesBrand = selectedBrand === "" || v.brand === selectedBrand;
      const matchesModel = selectedModel === "" || v.model.toLowerCase().includes(selectedModel.toLowerCase());
      const matchesYear = selectedYear === "" || v.year.toString() === selectedYear;
      const matchesPrice = v.price >= priceRange[0] && v.price <= priceRange[1];
      return matchesSearch && matchesBrand && matchesModel && matchesYear && matchesPrice;
    });
  }, [vehicles, search, selectedBrand, selectedModel, selectedYear, priceRange]);

  const title = type === 'car' ? 'Carros' : 'Motos';
  const icon = type === 'car' ? <Car className="w-8 h-8" /> : <Bike className="w-8 h-8" />;

  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
          <div className="flex items-center gap-4">
            <div className="bg-brand-600 p-4 rounded-2xl text-white shadow-lg">
              {icon}
            </div>
            <div>
              <h1 className="text-4xl font-bold font-display text-gray-900 tracking-tight">{title} em Petrolina</h1>
              <p className="text-gray-500 font-medium">Confira nossa seleção de {filteredVehicles.length} carros seminovos e usados disponíveis em Petrolina e região.</p>
            </div>
          </div>

          <div className="flex w-full md:w-auto gap-3">
            <div className="relative flex-grow md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por marca ou modelo..."
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-brand-500 outline-none transition-all shadow-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "p-4 rounded-2xl border transition-all flex items-center gap-2 font-bold",
                showFilters 
                  ? "bg-brand-600 border-brand-600 text-white" 
                  : "bg-white border-gray-200 text-gray-600 hover:border-brand-600"
              )}
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="hidden sm:inline">Filtros</span>
            </button>
          </div>
        </div>

        {/* Filter Drawer/Bar */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-12 overflow-hidden"
            >
              <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                <button 
                  onClick={() => setShowFilters(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-brand-600"
                >
                  <X className="w-6 h-6" />
                </button>
                
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-900 uppercase tracking-widest">Marca</label>
                  <select
                    className="w-full p-4 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-medium"
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                  >
                    <option value="">Todas as Marcas</option>
                    {Array.from(new Set([...brands, ...commonBrands])).sort().map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-900 uppercase tracking-widest">Modelo Comum</label>
                  <select
                    className="w-full p-4 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-medium"
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                  >
                    <option value="">Todos os Modelos</option>
                    {commonModels.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-900 uppercase tracking-widest">Ano</label>
                  <select
                    className="w-full p-4 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-medium"
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                  >
                    <option value="">Todos os Anos</option>
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>

                <div className="space-y-3 lg:col-span-2">
                  <label className="text-sm font-bold text-gray-900 uppercase tracking-widest block">
                    Preço Máximo: {formatCurrency(priceRange[1])}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1000000"
                    step="5000"
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-600 mt-2"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  />
                  <div className="flex justify-between text-xs font-bold text-gray-400">
                    <span>R$ 0</span>
                    <span>R$ 1.000.000+</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Vehicle List */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="animate-pulse bg-white aspect-[3/4] rounded-3xl shadow-sm border border-gray-100"></div>
            ))}
          </div>
        ) : filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredVehicles.map(vehicle => (
              // @ts-ignore
              <VehicleCard key={vehicle.id} vehicle={vehicle as any} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-gray-100 max-w-2xl mx-auto shadow-sm">
            <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
              <Search className="w-10 h-10 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Nenhum veículo encontrado</h2>
            <p className="text-gray-500 mb-8">Tente ajustar seus filtros para encontrar o que procura.</p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedBrand("");
                setSelectedYear("");
                setPriceRange([0, 1000000]);
              }}
              className="px-6 py-3 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-700 transition-colors"
            >
              Limpar Filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
