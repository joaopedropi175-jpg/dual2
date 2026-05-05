import { Link } from 'react-router-dom';
import { Car, Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-950 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-xl shadow-black/20">
                  <span className="text-brand-600 font-black text-2xl italic tracking-tighter">D</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-brand-500 rounded-md border-2 border-brand-900 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white leading-none tracking-tight uppercase italic">Dual</span>
                <span className="text-[10px] font-bold text-brand-400 tracking-[0.35em] uppercase ml-0.5">Veículos</span>
              </div>
            </Link>
            <p className="text-brand-200 leading-relaxed max-w-xs">
              Especialistas na venda e intermediação de veículos seminovos. Qualidade e confiança que você merece.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-brand-900 rounded-full hover:bg-brand-800 transition-colors">
                <Instagram className="w-5 h-5 text-brand-300" />
              </a>
              <a href="#" className="p-2 bg-brand-900 rounded-full hover:bg-brand-800 transition-colors">
                <Facebook className="w-5 h-5 text-brand-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Menu Rápido</h3>
            <ul className="space-y-4">
              <li><Link to="/carros" className="text-brand-300 hover:text-white transition-colors">Carros Disponíveis</Link></li>
              <li><Link to="/motos" className="text-brand-300 hover:text-white transition-colors">Motos Disponíveis</Link></li>
              <li><Link to="/vender" className="text-brand-300 hover:text-white transition-colors">Venda seu Veículo</Link></li>
              <li><Link to="/sobre" className="text-brand-300 hover:text-white transition-colors">Nossa História</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Contato</h3>
            <ul className="space-y-4 font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-500 flex-shrink-0 mt-1" />
                <a 
                  href="https://maps.google.com/?q=Av.+Mal.+Hermes+da+Fonseca+-+Antonio+Cassimiro,+Petrolina+-+PE,+56321-630"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-200 hover:text-white transition-colors"
                >
                  Av. Mal. Hermes da Fonseca - Antonio Cassimiro, Petrolina - PE
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-500 flex-shrink-0" />
                <span className="text-brand-200">(87) 99150-5454</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-500 flex-shrink-0" />
                <span className="text-brand-200">contato@dualveiculos.com</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Horário de Atendimento</h3>
            <div className="space-y-2 text-brand-200">
              <p>Segunda - Sexta: 08:00 às 18:00</p>
              <p>Sábado: 08:00 às 13:00</p>
              <p>Domingo: Fechado</p>
            </div>
            <div className="pt-4">
              <Link 
                to="/admin/login" 
                className="text-xs font-bold text-brand-500 uppercase tracking-widest hover:text-white transition-all flex items-center gap-2"
              >
                <div className="w-1 h-1 bg-brand-500 rounded-full"></div>
                Acesso Administrativo
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-400">
          <p>© {currentYear} Dual Veículos. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
