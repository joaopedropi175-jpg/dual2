import { ArrowRight, Car, Bike, ShieldCheck, Star, Users, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { collection, query, where, limit, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import VehicleCard from '../components/ui/VehicleCard';

export default function Home() {
  const [featuredVehicles, setFeaturedVehicles] = useState<any[]>([]);
  const [siteConfig, setSiteConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [headlineIndex, setHeadlineIndex] = useState(0);

  const slides = [
    {
      title: "Seu seminovo com qualidade, segurança e procedência",
      subtitle: "Veículos rigorosamente selecionados para garantir sua total tranquilidade."
    },
    {
      title: "A melhor negociação para o seu próximo veículo",
      subtitle: "Taxas exclusivas e as melhores condições de financiamento da região."
    },
    {
      title: "Transparência total em cada quilômetro rodado",
      subtitle: "Histórico completo e vistoria cautelar em 100% do nosso estoque."
    },
    {
      title: "Realizando sonhos com confiança e honestidade",
      subtitle: "Há anos sendo referência em satisfação para quem busca o melhor."
    },
    {
      title: "O estoque mais selecionado de Petrolina e região",
      subtitle: "As melhores marcas e modelos prontos para você sair acelerando."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch featured vehicles
        const q = query(
          collection(db, 'vehicles'),
          where('status', '==', 'available'),
          where('isFeatured', '==', true),
          limit(4)
        );
        const snap = await getDocs(q);
        setFeaturedVehicles(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

        // Fetch site config
        const configSnap = await getDoc(doc(db, 'siteConfig', 'main'));
        if (configSnap.exists()) {
          setSiteConfig(configSnap.data());
        }
      } catch (error) {
        console.error("Error fetching homepage data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-brand-950">
        {/* Background Overlay Pattern */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 bg-brand-600/20 text-brand-300 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-4 border border-brand-500/30">
                Sua revenda de confiança em Petrolina
              </span>
              <div className="min-h-[220px] md:min-h-[240px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={headlineIndex}
                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                    transition={{ duration: 0.8, ease: "circOut" }}
                  >
                    <h1 className="text-5xl md:text-7xl font-bold font-display text-white leading-[1.1] mb-6 tracking-tight">
                      {slides[headlineIndex].title}
                    </h1>
                    <p className="text-lg md:text-xl text-brand-200/80 max-w-2xl mx-auto leading-relaxed font-medium">
                      {slides[headlineIndex].subtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/carros"
                className="group flex items-center justify-center gap-2 px-8 py-4 bg-white text-brand-900 font-bold rounded-2xl hover:bg-brand-50 transition-all hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] shadow-xl"
              >
                <Car className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                Ver Carros
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/motos"
                className="group flex items-center justify-center gap-2 px-8 py-4 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-500 transition-all hover:shadow-[0_0_40px_-10px_rgba(12,145,233,0.5)] shadow-xl"
              >
                <Bike className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                Ver Motos
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 1, duration: 2 }}
              className="flex items-center justify-center gap-12 pt-12 grayscale brightness-200"
            >
              {/* Optional: Add partner logos or trust badges */}
              <div className="flex flex-col items-center">
                <ShieldCheck className="w-10 h-10 mb-2" />
                <span className="text-[10px] font-bold tracking-widest uppercase">Segurança</span>
              </div>
              <div className="flex flex-col items-center">
                <Users className="w-10 h-10 mb-2" />
                <span className="text-[10px] font-bold tracking-widest uppercase">Clientes</span>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle2 className="w-10 h-10 mb-2" />
                <span className="text-[10px] font-bold tracking-widest uppercase">Garantia</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"></div>
      </section>

      {/* Featured Vehicles Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-brand-600 font-bold uppercase tracking-widest text-xs mb-3 block">Estoque Selecionado em Petrolina</span>
              <h2 className="text-4xl font-bold text-gray-900 font-display">Seminovos e Usados em Destaque</h2>
              <div className="h-1.5 w-20 bg-brand-600 mt-4 rounded-full"></div>
            </div>
            <Link to="/carros" className="text-brand-600 font-bold flex items-center gap-2 hover:translate-x-2 transition-transform">
              Ver estoque completo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="animate-pulse bg-gray-100 h-[400px] rounded-2xl"></div>
              ))}
            </div>
          ) : featuredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredVehicles.map(vehicle => (
                // @ts-ignore
                <VehicleCard key={vehicle.id} vehicle={vehicle as any} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
              <Car className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Nenhum veículo em destaque no momento.</p>
            </div>
          )}
        </div>
      </section>

      {/* Sell CTA Section */}
      <section className="py-24 bg-brand-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-100 rounded-full blur-3xl -mr-48 -mt-48 opacity-50"></div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="bg-brand-900 rounded-[3rem] p-10 md:p-20 text-white shadow-2xl overflow-hidden relative group">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <span className="text-brand-300 font-bold uppercase tracking-widest text-xs">Oportunidade</span>
                  <h2 className="text-4xl md:text-5xl font-bold font-display leading-tight">
                    Quer vender seu veículo com rapidez e segurança?
                  </h2>
                  <p className="text-brand-100 text-lg opacity-80">
                    Nós cuidamos de todo o processo de venda para você. Deixe seu carro ou moto com quem entende do assunto.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/vender"
                    className="px-8 py-4 bg-brand-500 text-white font-bold rounded-2xl hover:bg-brand-400 transition-all text-center"
                  >
                    Venda seu veículo conosco
                  </Link>
                  <Link
                    to="/contato"
                    className="px-8 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-all text-center backdrop-blur-sm"
                  >
                    Fale com um consultor
                  </Link>
                </div>
              </div>
              <div className="relative hidden lg:block">
                <div className="absolute inset-0 bg-brand-800/50 rounded-3xl rotate-3 scale-105"></div>
                <div className="relative bg-brand-950 rounded-3xl p-8 border border-brand-700/50 shadow-2xl">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 border-b border-brand-800 pb-6">
                      <div className="bg-brand-500/20 p-3 rounded-xl border border-brand-500/30">
                        <Star className="w-6 h-6 text-brand-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Avaliação Justa</h4>
                        <p className="text-sm text-brand-300">Garantimos o melhor preço de revenda.</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 border-b border-brand-800 pb-6">
                      <div className="bg-brand-500/20 p-3 rounded-xl border border-brand-500/30">
                        <Users className="w-6 h-6 text-brand-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Base de Clientes</h4>
                        <p className="text-sm text-brand-300">Exposição para centenas de interessados.</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-brand-500/20 p-3 rounded-xl border border-brand-500/30">
                        <ShieldCheck className="w-6 h-6 text-brand-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Procedência</h4>
                        <p className="text-sm text-brand-300">Segurança jurídica em todo o processo.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-600 font-bold uppercase tracking-widest text-xs mb-3 block">Depoimentos</span>
            <h2 className="text-4xl font-bold font-display text-gray-900">O que nossos clientes dizem</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "João Silva", text: "Excelente atendimento e procedência garantida. Comprei meu carro e estou muito satisfeito!", car: "Corolla 2022" },
              { name: "Maria Oliveira", text: "Vendi minha moto em tempo recorde com a intermediação da Dual. Equipe muito profissional.", car: "Hornet 600" },
              { name: "Ricardo Santos", text: "A honestidade e transparência da Dual Veículos me conquistaram. Recomendo a todos!", car: "Hilux 2023" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:border-brand-200 transition-colors"
              >
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 text-amber-500 fill-current" />)}
                </div>
                <p className="text-gray-700 italic mb-8 leading-relaxed">"{item.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold">
                    {item.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.name}</h4>
                    <p className="text-xs text-brand-500 font-bold">{item.car}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
