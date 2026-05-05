import { motion } from 'motion/react';
import { ShieldCheck, Target, Heart, Award, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function About() {
  const [siteConfig, setSiteConfig] = useState<any>(null);

  useEffect(() => {
    const fetchConfig = async () => {
      const snap = await getDoc(doc(db, 'siteConfig', 'main'));
      if (snap.exists()) setSiteConfig(snap.data());
    };
    fetchConfig();
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-brand-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]"></div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto space-y-4"
          >
            <span className="text-brand-300 font-bold uppercase tracking-[0.3em] text-xs">Conheça-nos</span>
            <h1 className="text-4xl md:text-6xl font-bold font-display text-white tracking-tight">Sobre a Dual Veículos</h1>
            <p className="text-brand-100/80 text-lg md:text-xl font-medium leading-relaxed">
              Tradição, transparência e os melhores carros seminovos de Petrolina.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-brand-100 rounded-[3rem] -rotate-2"></div>
              <img
                src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=800&auto=format&fit=crop"
                alt="Concessionária"
                className="relative rounded-[2.5rem] shadow-2xl object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-3xl shadow-xl border border-gray-100 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="bg-brand-600 p-3 rounded-2xl text-white">
                    <Award className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900 leading-none tracking-tight">10+ Anos</p>
                    <p className="text-sm font-medium text-gray-500">No mercado Automotivo</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-3xl font-bold font-display text-gray-900 tracking-tight">Nossa História</h2>
                <div className="h-1.5 w-16 bg-brand-600 rounded-full"></div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {siteConfig?.aboutText || "A Dual Veículos nasceu com o propósito de transformar a experiência de compra de seminovos em Petrolina e região. Com foco total na qualidade e na procedência de cada item do nosso estoque, construímos uma história baseada na confiança de nossos clientes."}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: "Qualidade", desc: "Apenas veículos periciados" },
                  { title: "Segurança", desc: "Transações seguras e ágeis" },
                  { title: "Transparência", desc: "Histórico completo dos itens" },
                  { title: "Garantia", desc: "Suporte pós-venda dedicado" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-600 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6"
            >
              <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto text-brand-600">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-display text-gray-900">Missão</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                {siteConfig?.mission || "Oferecer veículos de qualidade com transparência e segurança."}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6"
            >
              <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto text-brand-600">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-display text-gray-900">Visão</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                {siteConfig?.vision || "Ser referência regional em revenda de seminovos."}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6"
            >
              <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto text-brand-600">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-display text-gray-900">Valores</h3>
              <ul className="text-gray-500 font-medium space-y-2">
                {(siteConfig?.values || ["Confiança", "Honestidade", "Qualidade", "Compromisso"]).map((v: string) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
