import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'motion/react';
import { Camera, Send, CheckCircle2, Info, Loader2, Car, Bike, X, Upload } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { toast } from 'react-hot-toast';

export default function Sell() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deviceImages, setDeviceImages] = useState<string[]>([]);
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();
  
  const type = watch("type") || "car";
  const commonModels = type === 'car' 
    ? ["Civic", "Corolla", "HB20", "Onix", "Gol", "Renegade", "Compass", "Hilux", "S10", "Palio", "Ka", "Tracker", "Argo", "Mobi", "Polo"]
    : ["CG 160", "Biz", "NXR 160 Bros", "XRE 300", "Fazer 250", "Lander", "Pop 110i", "Twister", "Hornet", "BMW GS", "PCX", "Elite 125", "NMAX", "Vulcan S"];

  const commonBrands = type === 'car'
    ? ["Toyota", "Honda", "Volkswagen", "Fiat", "Chevrolet", "Hyundai", "Jeep", "Ford", "Renault", "Nissan", "Caoa Cherry", "Mitsubishi", "Peugeot", "Citroën", "BMW"]
    : ["Honda", "Yamaha", "BMW", "Kawasaki", "Suzuki", "Triumph", "Dafra", "KTM", "Ducati", "Harley-Davidson", "Royal Enfield", "Shineray"];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      if (deviceImages.length >= 3) {
        toast.error("O limite é de 3 imagens por anúncio.");
        return;
      }
      if (file.size > 800 * 1024) { // 800KB Limit to stay safe within Firestore 1MB doc limit
        toast.error(`A imagem ${file.name} é muito grande. Escolha uma foto menor.`);
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setDeviceImages(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeDeviceImage = (index: number) => {
    setDeviceImages(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    const path = 'vehicles';
    try {
      const imageUrls = (data.imageUrls || "").split(",").map((url: string) => url.trim()).filter((url: string) => url !== "");
      const allImages = [...imageUrls, ...deviceImages];

      // Combine features
      const selectedFeatures = data.features || [];
      const finalFeatures = Array.from(new Set(['Vistoria Cautelar', 'Garantia Dual', ...selectedFeatures]));

      await addDoc(collection(db, path), {
        ...data,
        status: 'pending_approval',
        price: parseFloat(data.price),
        year: parseInt(data.year),
        km: parseInt(data.km) || 0,
        features: finalFeatures,
        createdAt: serverTimestamp(),
        source: 'third_party',
        isFeatured: false,
        images: allImages
      });
      setIsSubmitted(true);
      reset();
      setDeviceImages([]);
      toast.success('Anúncio enviado com sucesso! Aguarde aprovação.');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="py-24 animate-in fade-in zoom-in duration-500">
        <div className="container mx-auto px-4 max-w-xl text-center">
          <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-brand-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-brand-500"></div>
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4 font-display">Recebemos sua proposta!</h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Nossa equipe analisará as informações do seu veículo e entrará em contato via WhatsApp o mais rápido possível.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="w-full py-4 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 transition-all shadow-lg hover:shadow-brand-200"
            >
              Enviar outro veículo
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 flex flex-col items-center">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <span className="text-brand-600 font-bold uppercase tracking-widest text-xs">Revenda Profissional</span>
          <h1 className="text-4xl md:text-5xl font-bold font-display text-gray-900 tracking-tight">Venda seu veículo na Dual</h1>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">
            Preencha o formulário abaixo com os dados do seu carro ou moto. 
            Nossa equipe de consultores fará uma avaliação e entrará em contato para os próximos passos.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Info Column */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-brand-900 text-white p-8 rounded-[2.5rem] shadow-xl space-y-8">
              <h2 className="text-2xl font-bold font-display border-b border-brand-800 pb-4">Por que vender conosco?</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-brand-500/20 p-2 rounded-lg border border-brand-500/30 shrink-0 h-fit">
                    <Info className="w-5 h-5 text-brand-300" />
                  </div>
                  <p className="text-sm text-brand-100 opacity-80 leading-relaxed font-medium">
                    <span className="text-white font-bold block mb-1">Visibilidade Máxima</span>
                    Seu veículo será exibido em nosso site e redes sociais para milhares de interessados.
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="bg-brand-500/20 p-2 rounded-lg border border-brand-500/30 shrink-0 h-fit">
                    <CheckCircle2 className="w-5 h-5 text-brand-300" />
                  </div>
                  <p className="text-sm text-brand-100 opacity-80 leading-relaxed font-medium">
                    <span className="text-white font-bold block mb-1">Qualidade Dual</span>
                    Utilizamos nossa credibilidade para facilitar a negociação com compradores.
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="bg-brand-500/20 p-2 rounded-lg border border-brand-500/30 shrink-0 h-fit">
                    <Camera className="w-5 h-5 text-brand-300" />
                  </div>
                  <p className="text-sm text-brand-100 opacity-80 leading-relaxed font-medium">
                    <span className="text-white font-bold block mb-1">Fotos Profissionais</span>
                    Opção de sessão de fotos exclusiva para destacar os melhores ângulos do seu veículo.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-6 rounded-[2rem]">
              <div className="flex gap-3 items-center mb-3">
                <Info className="w-5 h-5 text-amber-600" />
                <h4 className="font-bold text-amber-900 text-sm">Observação</h4>
              </div>
              <p className="text-xs text-amber-800 font-medium leading-relaxed">
                As propostas passarão por triagem técnica. Reservamo-nos o direito de recusar veículos que não atendam aos nossos padrões de qualidade e procedência.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-2">
            <motion.form
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-gray-100 space-y-8"
            >
              {/* Personal Info */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4 mb-4">Informações de Contato</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Nome Completo</label>
                    <input
                      {...register('sellerName', { required: true })}
                      placeholder="Ex: João Silva"
                      className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">WhatsApp / Telefone</label>
                    <input
                      {...register('sellerContact', { required: true })}
                      placeholder="Ex: (87) 99150-5454"
                      className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">E-mail</label>
                  <input
                    {...register('sellerEmail', { required: true })}
                    type="email"
                    placeholder="Ex: joao@email.com"
                    className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Vehicle Info */}
              <div className="space-y-6 pt-6 border-t border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4 mb-4">Dados do Veículo</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Tipo de Veículo</label>
                    <div className="grid grid-cols-2 gap-2">
                      <label className="cursor-pointer">
                        <input
                          type="radio"
                          {...register('type', { required: true })}
                          value="car"
                          className="peer sr-only"
                          defaultChecked
                        />
                        <div className="flex items-center justify-center gap-2 p-4 bg-gray-50 rounded-2xl border-2 border-transparent peer-checked:bg-brand-50 peer-checked:border-brand-600 peer-checked:text-brand-600 transition-all font-bold grayscale peer-checked:grayscale-0 opacity-60 peer-checked:opacity-100">
                          <Car className="w-5 h-5" />
                          Carro
                        </div>
                      </label>
                      <label className="cursor-pointer">
                        <input
                          type="radio"
                          {...register('type', { required: true })}
                          value="motorcycle"
                          className="peer sr-only"
                        />
                        <div className="flex items-center justify-center gap-2 p-4 bg-gray-50 rounded-2xl border-2 border-transparent peer-checked:bg-brand-50 peer-checked:border-brand-600 peer-checked:text-brand-600 transition-all font-bold grayscale peer-checked:grayscale-0 opacity-60 peer-checked:opacity-100">
                          <Bike className="w-5 h-5" />
                          Moto
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Marca</label>
                    <input
                      {...register('brand', { required: true })}
                      placeholder="Ex: Toyota / Honda"
                      list="brands-list-public"
                      className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all"
                    />
                    <datalist id="brands-list-public">
                      {commonBrands.map(b => <option key={b} value={b} />)}
                    </datalist>
                  </div>
                </div>
 
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Modelo</label>
                    <input
                      {...register('model', { required: true })}
                      placeholder="Ex: Corolla XEI 2.0"
                      list="models-list-public"
                      className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all"
                    />
                    <datalist id="models-list-public">
                      {commonModels.map(m => <option key={m} value={m} />)}
                    </datalist>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Ano</label>
                    <input
                      {...register('year', { required: true })}
                      type="number"
                      placeholder="Ex: 2022"
                      className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Quilometragem (KM)</label>
                    <input
                      {...register('km', { required: true })}
                      type="number"
                      placeholder="Ex: 25000"
                      className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Motorização</label>
                    <input
                      {...register('engine', { required: true })}
                      placeholder="Ex: 1.6 Flex"
                      list="engines-list-public"
                      className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all"
                    />
                    <datalist id="engines-list-public">
                       <option value="1.0" /><option value="1.4 Turbo" /><option value="2.0" /><option value="160cc" /><option value="300cc" />
                    </datalist>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Câmbio</label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="cursor-pointer">
                      <input type="radio" {...register('transmission', { required: true })} value="Automático" className="peer sr-only" defaultChecked />
                      <div className="flex items-center justify-center p-4 bg-gray-50 rounded-2xl border-2 border-transparent peer-checked:bg-brand-50 peer-checked:border-brand-600 peer-checked:text-brand-600 transition-all font-bold opacity-60 peer-checked:opacity-100">Automático</div>
                    </label>
                    <label className="cursor-pointer">
                      <input type="radio" {...register('transmission', { required: true })} value="Manual" className="peer sr-only" />
                      <div className="flex items-center justify-center p-4 bg-gray-50 rounded-2xl border-2 border-transparent peer-checked:bg-brand-50 peer-checked:border-brand-600 peer-checked:text-brand-600 transition-all font-bold opacity-60 peer-checked:opacity-100">Manual</div>
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Preço Desejado (R$)</label>
                  <input
                    {...register('price', { required: true })}
                    type="number"
                    placeholder="Ex: 85000"
                    className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all font-bold text-brand-600"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Diferenciais</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Manual', 'Chave Reserva', 'IPVA Pago', 'Único Dono', 'Revisado'].map(feat => (
                      <label key={feat} className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl cursor-pointer hover:bg-gray-100 transition-colors">
                        <input type="checkbox" value={feat} {...register('features')} className="w-5 h-5 accent-brand-600 rounded-lg" />
                        <span className="text-sm font-bold text-gray-700">{feat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Observações / Detalhes</label>
                  <textarea
                    {...register('description')}
                    rows={4}
                    placeholder="Conte-nos mais sobre o estado do veículo, quilometragem, etc."
                    className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1 flex items-center gap-2">
                      <Upload className="w-3 h-3" /> Fotos do Veículo (Arquivos)
                    </label>
                    <div className="flex flex-wrap gap-3">
                      <label className={`w-20 h-20 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-brand-500 hover:bg-brand-50 transition-all group ${deviceImages.length >= 3 ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        <Upload className="w-6 h-6 text-gray-400 group-hover:text-brand-500" />
                        <span className="text-[10px] font-bold text-gray-400 group-hover:text-brand-500 mt-1">Sube</span>
                        <input type="file" multiple accept="image/*" onChange={handleFileChange} className="hidden" disabled={deviceImages.length >= 3} />
                      </label>
                      
                      {deviceImages.map((img, idx) => (
                        <div key={idx} className="relative w-20 h-20 group">
                          <img src={img} alt="Preview" className="w-full h-full object-cover rounded-2xl border border-brand-100" />
                          <button 
                            type="button"
                            onClick={() => removeDeviceImage(idx)}
                            className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1 flex items-center gap-2">
                      <Camera className="w-3 h-3" /> Ou Links Externos (Opcional)
                    </label>
                    <textarea
                      {...register('imageUrls')}
                      rows={2}
                      placeholder="https://imgur.com/foto1.jpg, https://imgur.com/foto2.jpg"
                      className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all resize-none text-xs"
                    ></textarea>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-brand-900 text-white font-bold rounded-2xl hover:bg-brand-800 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar para avaliação
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-gray-400 mt-6 font-medium">
                  Ao clicar em enviar, você concorda que nossa equipe entre em contato via WhatsApp e e-mail.
                </p>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </div>
  );
}
