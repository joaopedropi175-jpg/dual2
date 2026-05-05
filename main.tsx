/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Inventory from './pages/Inventory';
import Sell from './pages/Sell';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminLogin from './pages/Admin/Login';
import AdminDashboard from './pages/Admin/Dashboard';
import VehicleDetails from './pages/VehicleDetails';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import { Toaster } from 'react-hot-toast'; // I'll need to install this or just use alert
import { useEffect } from 'react';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './lib/firebase';

export default function App() {
  // Initialize Site Config if empty
  useEffect(() => {
    const initConfig = async () => {
      const path = 'siteConfig/main';
      try {
        const configRef = doc(db, 'siteConfig', 'main');
        const snap = await getDoc(configRef);
        if (!snap.exists()) {
          await setDoc(configRef, {
            heroTitle: "Carros seminovos em Petrolina com qualidade e procedência",
            heroSubtitle: "A Dual Veículos oferece os melhores carros usados da região com transparência total e segurança.",
            aboutText: "A Dual Veículos nasceu com o propósito de oferecer veículos de qualidade em Petrolina com transparência e segurança.",
            mission: "Oferecer veículos de qualidade com transparência e segurança",
            vision: "Sua escolha de confiança em revenda de seminovos",
            values: ["Confiança", "Honestidade", "Qualidade", "Compromisso com o cliente"],
            whatsapp: "5587991505454",
            address: "Av. Mal. Hermes da Fonseca - Antonio Cassimiro, Petrolina - PE",
            email: "contato@dualveiculos.com"
          });
        }
      } catch (error) {
        // If it's a permission error during init, we might just be guest
        console.warn('Silent config initialization failure (likely mission or insufficient permissions):', error);
      }
    };
    initConfig();
  }, []);

  return (
    <Router>
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/carros" element={<Inventory type="car" />} />
            <Route path="/motos" element={<Inventory type="motorcycle" />} />
            <Route path="/veiculo/:id" element={<VehicleDetails />} />
            <Route path="/vender" element={<Sell />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/*" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
        <a 
          href="https://wa.me/5587991505454" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-transform hover:scale-110 z-50 flex items-center justify-center"
          aria-label="WhatsApp"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.767 5.767 0 1.267.405 2.435 1.088 3.393L6.5 18.5l3.245-.85c.915.545 1.983.867 3.12.867 3.181 0 5.767-2.586 5.767-5.767 0-3.181-2.587-5.767-5.767-5.767zm3.504 8.272c-.147.415-.722.757-1.189.85-.297.059-.687.098-1.574-.274-1.137-.478-2.316-1.637-2.885-2.227l-.053-.056c-.506-.549-.912-1.332-.912-2.138 0-1.003.524-1.493.712-1.688.136-.14.363-.204.577-.204.068 0 .132.004.186.012.21.033.315.04.457.382.164.398.56.1.366z" />
            <path d="M12.012 2.25c-5.347 0-9.692 4.345-9.692 9.692 0 1.713.447 3.317 1.23 4.717L2.25 21.75l5.228-1.372a9.61 9.61 0 004.534 1.136c5.347 0 9.692-4.345 9.692-9.692 0-5.347-4.345-9.692-9.692-9.692zm0 17.585a7.863 7.863 0 01-4.01-1.088l-.29-.172-2.98.782.796-2.912-.19-.302a7.86 7.86 0 01-1.12-4.02c0-4.35 3.535-7.884 7.884-7.884 4.35 0 7.884 3.535 7.884 7.884 0 4.35-3.535 7.884-7.884 7.884z" />
          </svg>
        </a>
      </div>
    </Router>
  );
}
