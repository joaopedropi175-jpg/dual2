import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Car, Bike, Phone, Info, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const navItems = [
  { name: 'Início', href: '/', icon: Info },
  { name: 'Carros', href: '/carros', icon: Car },
  { name: 'Motos', href: '/motos', icon: Bike },
  { name: 'Venda seu Veículo', href: '/vender', icon: LayoutDashboard },
  { name: 'Sobre', href: '/sobre', icon: Info },
  { name: 'Contato', href: '/contato', icon: Phone },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-11 h-11 bg-brand-600 rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-transform shadow-lg shadow-brand-200">
                <span className="text-white font-black text-2xl italic tracking-tighter">D</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-gray-900 rounded-md border-2 border-white flex items-center justify-center">
                <div className="w-2 h-2 bg-brand-400 rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-gray-900 leading-none tracking-tight uppercase italic">Dual</span>
              <span className="text-[10px] font-bold text-brand-600 tracking-[0.35em] uppercase ml-0.5">Veículos</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-brand-600",
                  location.pathname === item.href ? "text-brand-600" : "text-gray-600"
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="h-6 w-px bg-gray-200 ml-2"></div>
            <Link
              to="/admin/login"
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-gray-400 border border-gray-200 rounded-full hover:bg-gray-50 hover:text-brand-600 transition-all uppercase tracking-widest"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Entrar Admin
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors",
                    location.pathname === item.href 
                      ? "bg-brand-50 text-brand-600" 
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
