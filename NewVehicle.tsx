import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { Camera, Save, ArrowLeft, Loader2, Car, Bike, Info, X, Upload } from 'lucide-react';
import { addDoc, collection, serverTimestamp, doc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { toast } from 'react-hot-toast';

export default function NewVehicle() {
  const { id } = useParams();
  const isEditing = !!id;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(isEditing);
  const [deviceImages, setDeviceImages] = useState<string[]>([]);
  const navigate = useNavigate();
  const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (isEditing) {
      const fetchVehicle = async () => {
        try {
          const snap = await getDoc(doc(db, 'vehicles', id));
          if (snap.exists()) {
            const data = snap.data();
            reset(data);
            if (data.images) {
              setDeviceImages(data.images);
            }
          } else {
            toast.error("Veículo não encontrado.");
            navigate('/admin/dashboard');
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, `vehicles/${id}`);
        } finally {
          setLoading(false);
        }
      };
      fetchVehicle();
    }
  }, [id, isEditing, reset, setValue, navigate]);

  const type = watch("type") || "car";
  const commonModels = type === 'car' 
    ? ["Civic", "Corolla", "HB20", "Onix", "Gol", "Renegade", "Compass", "Hilux", "S10", "Palio", "Ka", "Track", "Argo", "Mobi", "Polo"]
    : ["CG 160", "Biz", "NXR 160 Bros", "XRE 300", "Fazer 250", "Lander", "Pop 110i", "Twister", "Hornet", "BMW GS", "PCX", "Elite 125", "NMAX", "Vulcan S"];

  const commonBrands = type === 'car'
    ? ["Toyota", "Honda", "Volkswagen", "Fiat", "Chevrolet", "Hyundai", "Jeep", "Ford", "Renault", "Nissan", "Caoa Cherry", "Mitsubishi", "Peugeot", "Citroën", "BMW"]
    : ["Honda", "Yamaha", "BMW", "Kawasaki", "Suzuki", "Triumph", "Dafra", "KTM", "Ducati", "Harley-Davidson", "Royal Enfield", "Shineray"];

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          // Higher resolution for better quality
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 1200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Better quality (0.7 is a good balance for web)
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          resolve(dataUrl);
        };
        img.onerror = reject;
      };
      reader.onerror = reject;
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles: File[] = Array.from(files);
    
    for (const file of newFiles) {
      if (deviceImages.length >= 4) {
        toast.error("Limite de 4 imagens locais atingido para segurança do banco de dados.");
        break;
      }

      try {
        const compressed = await compressImage(file);
        setDeviceImages(prev => [...prev, compressed]);
      } catch (error) {
        console.error("Compression failed", error);
        toast.error(`Erro ao processar imagem ${file.name}`);
      }
    }
    e.target.value = '';
  };

  const removeDeviceImage = (index: number) => {
    setDeviceImages(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    const path = isEditing ? `vehicles/${id}` : 'vehicles';
    try {
      const vehicleStatus = isEditing ? data.status : (auth.currentUser ? 'available' : 'pending_approval');
      
      // Use images from state (Base64)
      const allImages = deviceImages;

      if (allImages.length === 0) {
        toast.error("Adicione pelo menos uma imagem.");
        setIsSubmitting(false);
        return;
      }

      // Check total size to prevent Firestore 1MB limit error (approx 900KB threshold for images)
      const totalSize = allImages.reduce((acc, img) => acc + img.length, 0);
      if (totalSize > 900000) { 
        toast.error("O conteúdo das imagens é muito grande para o banco de dados. Por favor, tente remover uma imagem local para garantir melhor qualidade.");
        setIsSubmitting(false);
        return;
      }

      // Combine features: ensure Vistoria Cautelar and Garantia Dual are always present
      const selectedFeatures = data.features || [];
      const finalFeatures = Array.from(new Set(['Vistoria Cautelar', 'Garantia Dual', ...selectedFeatures]));

      const vehicleData = {
        ...data,
        year: parseInt(data.year),
        price: parseFloat(data.price),
        km: parseInt(data.km) || 0,
        description: data.description || "",
        status: vehicleStatus,
        features: finalFeatures,
        updatedAt: serverTimestamp(),
        isFeatured: data.isFeatured === 'true' || data.isFeatured === true,
        images: allImages, 
        source: data.source || 'inventory'
      };

      if (isEditing) {
        await updateDoc(doc(db, 'vehicles', id!), vehicleData);
        toast.success("Veículo atualizado com sucesso!");
      } else {
        await addDoc(collection(db, 'vehicles'), {
          ...vehicleData,
          createdAt: serverTimestamp(),
        });
        
        if (!auth.currentUser) {
          toast.success("Veículo enviado para análise! (Login legado não tem permissão para publicação direta)");
        } else {
          toast.success("Veículo cadastrado com sucesso!");
        }
      }
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error("Erro ao salvar veículo. Verifique suas permissões.");
      handleFirestoreError(error, isEditing ? OperationType.UPDATE : OperationType.CREATE, path);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-brand-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-brand-600 font-bold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>
        <h1 className="text-3xl font-bold font-display text-gray-900 tracking-tight">
          {isEditing ? 'Editar Veículo' : 'Cadastrar Novo Veículo'}
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4 mb-4">Informações Básicas</h3>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Tipo de Veículo</label>
              <div className="grid grid-cols-2 gap-2">
                <label className="cursor-pointer">
                  <input type="radio" {...register('type', { required: true })} value="car" className="peer sr-only" defaultChecked />
                  <div className="flex items-center justify-center gap-2 p-4 bg-gray-50 rounded-2xl border-2 border-transparent peer-checked:bg-brand-50 peer-checked:border-brand-600 peer-checked:text-brand-600 transition-all font-bold opacity-60 peer-checked:opacity-100">
                    <Car className="w-5 h-5" /> Carro
                  </div>
                </label>
                <label className="cursor-pointer">
                  <input type="radio" {...register('type', { required: true })} value="motorcycle" className="peer sr-only" />
                  <div className="flex items-center justify-center gap-2 p-4 bg-gray-50 rounded-2xl border-2 border-transparent peer-checked:bg-brand-50 peer-checked:border-brand-600 peer-checked:text-brand-600 transition-all font-bold opacity-60 peer-checked:opacity-100">
                    <Bike className="w-5 h-5" /> Moto
                  </div>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Marca</label>
                <input {...register('brand', { required: true })} list="brands-list" className="input-admin" placeholder="Ex: Honda" />
                <datalist id="brands-list">
                  {commonBrands.map(b => <option key={b} value={b} />)}
                </datalist>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Ano</label>
                <input {...register('year', { required: true })} type="number" className="input-admin" placeholder="Ex: 2023" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Modelo</label>
              <input {...register('model', { required: true })} list="models-list" className="input-admin" placeholder="Ex: Civic G10" />
              <datalist id="models-list">
                {commonModels.map(m => <option key={m} value={m} />)}
              </datalist>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Quilometragem (KM)</label>
                <input {...register('km', { required: true })} type="number" className="input-admin" placeholder="Ex: 15000" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Motorização</label>
                <input {...register('engine', { required: true })} list="engines-list" className="input-admin" placeholder="Ex: 2.0 Turbo" />
                <datalist id="engines-list">
                  <option value="1.0" /><option value="1.0 Turbo" /><option value="1.4 Turbo" /><option value="1.6" /><option value="2.0" /><option value="2.0 Turbo" /><option value="3.0 V6" /><option value="150cc" /><option value="300cc" /><option value="600cc" /><option value="1000cc" />
                </datalist>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Câmbio</label>
              <div className="grid grid-cols-2 gap-2">
                <label className="cursor-pointer">
                  <input type="radio" {...register('transmission', { required: true })} value="Automático" className="peer sr-only" defaultChecked />
                  <div className="flex items-center justify-center p-3 bg-gray-50 rounded-xl border-2 border-transparent peer-checked:bg-brand-50 peer-checked:border-brand-600 peer-checked:text-brand-600 transition-all font-bold text-xs">Automático</div>
                </label>
                <label className="cursor-pointer">
                  <input type="radio" {...register('transmission', { required: true })} value="Manual" className="peer sr-only" />
                  <div className="flex items-center justify-center p-3 bg-gray-50 rounded-xl border-2 border-transparent peer-checked:bg-brand-50 peer-checked:border-brand-600 peer-checked:text-brand-600 transition-all font-bold text-xs">Manual</div>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Preço (R$)</label>
              <input {...register('price', { required: true })} type="number" className="input-admin text-brand-600 font-bold" placeholder="Ex: 125000" />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4 mb-4">Destaque e Detalhes</h3>
            
            <div className="space-y-2">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Descrição Comercial</label>
               <textarea {...register('description')} rows={5} className="input-admin resize-none h-44" placeholder="Opcional: Detalhes, km, acessórios..."></textarea>
            </div>

            <div className="space-y-4">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Diferenciais do Veículo</label>
               <div className="grid grid-cols-2 gap-3">
                  {['Manual', 'Chave Reserva', 'IPVA Pago', 'Único Dono', 'Revisado'].map(feat => (
                    <label key={feat} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
                      <input type="checkbox" value={feat} {...register('features')} className="w-4 h-4 accent-brand-600" />
                      <span className="text-xs font-bold text-gray-700">{feat}</span>
                    </label>
                  ))}
               </div>
               <p className="text-[10px] text-gray-400 font-medium italic">Vistoria Cautelar e Garantia Dual são inclusos automaticamente.</p>
            </div>

            <div className="p-6 bg-brand-50 rounded-2xl border border-brand-100 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <Info className="w-5 h-5 text-brand-600" />
                   <span className="text-sm font-bold text-brand-900 leading-none">Veículo em Destaque?</span>
                </div>
                <select {...register('isFeatured')} className="p-2 bg-white rounded-lg border border-brand-200 outline-none text-xs font-bold">
                   <option value="false">Não</option>
                   <option value="true">Sim</option>
                </select>
              </div>
              <p className="text-[10px] text-brand-500 font-medium leading-relaxed uppercase tracking-tighter">
                Veículos em destaque aparecem na página inicial com prioridade máxima.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <Upload className="w-3 h-3" /> Fotos do Veículo (Máx. 4)
                </label>
                <div className="flex flex-wrap gap-3">
                  <label className={`w-20 h-20 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-brand-500 hover:bg-brand-50 transition-all group ${deviceImages.length >= 4 ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <Upload className="w-6 h-6 text-gray-300 group-hover:text-brand-500" />
                    <span className="text-[10px] font-bold text-gray-400 group-hover:text-brand-500 mt-1">Subir</span>
                    <input type="file" multiple accept="image/*" onChange={handleFileChange} className="hidden" disabled={deviceImages.length >= 4} />
                  </label>
                  
                  {deviceImages.map((img, idx) => (
                    <div key={idx} className="relative w-20 h-20 group">
                      <img src={img} alt="Preview" className="w-full h-full object-cover rounded-2xl border border-gray-100" />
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
            </div>
          </div>
        </div>

        <div className="flex gap-4">
           <button 
            type="submit" 
            disabled={isSubmitting}
            className="flex-grow py-5 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-500 transition-all shadow-xl shadow-brand-100 flex items-center justify-center gap-3 text-lg"
           >
              {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Save className="w-6 h-6" /> Salvar Veículo</>}
           </button>
           <button 
            type="button" 
            onClick={() => navigate(-1)}
            className="px-10 py-5 bg-white text-gray-400 font-bold rounded-2xl hover:bg-gray-50 transition-all border border-gray-100 shadow-sm"
           >
              Cancelar
           </button>
        </div>
      </form>

      <style>{`
        .input-admin {
          width: 100%;
          padding: 1rem;
          background-color: #f9fafb;
          border: 2px solid transparent;
          border-radius: 1rem;
          outline: none;
          transition: all 0.2s;
          font-weight: 500;
        }
        .input-admin:focus {
          background-color: white;
          border-color: #0c91e9;
        }
      `}</style>
    </div>
  );
}
