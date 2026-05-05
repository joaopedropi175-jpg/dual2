import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';

export default function Contact() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
    alert("Mensagem enviada com sucesso!");
    reset();
  };

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-brand-600 font-bold uppercase tracking-widest text-xs">Fale Conosco</span>
          <h1 className="text-4xl md:text-5xl font-bold font-display text-gray-900 tracking-tight">Estamos prontos para te atender</h1>
          <p className="text-gray-500 font-medium">
            Dúvidas ou interesse em comprar carros seminovos em Petrolina? Mande uma mensagem para a melhor revenda da região ou visite nossa loja.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 bg-brand-900 p-12 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500 rounded-full blur-3xl -mr-32 -mt-32 opacity-20"></div>
            
            <div className="relative z-10 space-y-12">
              <h2 className="text-3xl font-bold font-display tracking-tight">Informações de Contato</h2>
              
              <div className="space-y-8">
                <div className="flex gap-6 items-start group">
                  <div className="bg-brand-500/20 p-4 rounded-2xl border border-brand-500/30 group-hover:bg-brand-500/30 transition-colors">
                    <Phone className="w-6 h-6 text-brand-300" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-brand-300 text-xs font-bold uppercase tracking-widest">Atendimento</p>
                    <p className="text-xl font-bold">(87) 99150-5454</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="bg-brand-500/20 p-4 rounded-2xl border border-brand-500/30 group-hover:bg-brand-500/30 transition-colors">
                    <Mail className="w-6 h-6 text-brand-300" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-brand-300 text-xs font-bold uppercase tracking-widest">E-mail</p>
                    <p className="text-xl font-bold">contato@dualveiculos.com</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="bg-brand-500/20 p-4 rounded-2xl border border-brand-500/30 group-hover:bg-brand-500/30 transition-colors">
                    <MapPin className="w-6 h-6 text-brand-300" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-brand-300 text-xs font-bold uppercase tracking-widest">Localização</p>
                    <p className="text-sm font-bold leading-tight">Av. Mal. Hermes da Fonseca<br/>Antonio Cassimiro, Petrolina - PE</p>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/5587991505454"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold p-6 rounded-3xl transition-all shadow-xl hover:shadow-green-500/20 text-center justify-center group"
              >
                <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Conversar pelo WhatsApp
              </a>
            </div>

            <div className="relative z-10 pt-12 border-t border-brand-800 hidden lg:block">
              <p className="text-brand-300 font-medium opacity-80">Nos acompanhe nas redes sociais:</p>
              <div className="flex gap-4 mt-4">
                {['Instagram', 'Facebook'].map(social => (
                  <span key={social} className="px-4 py-2 bg-brand-800 hover:bg-brand-700 rounded-xl text-xs font-bold cursor-pointer transition-colors">
                    {social}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 p-12 lg:p-16">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Seu Nome</label>
                  <input
                    {...register('name', { required: true })}
                    className="w-full p-5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm"
                    placeholder="Ex: João Silva"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Seu E-mail</label>
                  <input
                    {...register('email', { required: true })}
                    type="email"
                    className="w-full p-5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm"
                    placeholder="Ex: joao@email.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Assunto</label>
                <input
                  {...register('subject', { required: true })}
                  className="w-full p-5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm"
                  placeholder="Ex: Interesse em um veículo"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Mensagem</label>
                <textarea
                  {...register('message', { required: true })}
                  rows={5}
                  className="w-full p-5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm resize-none"
                  placeholder="Escreva sua mensagem aqui..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full lg:w-fit px-12 py-5 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 transition-all shadow-xl hover:shadow-brand-500/20 flex items-center justify-center gap-3"
              >
                Enviar Mensagem
                <Send className="w-5 h-5 ml-1" />
              </button>
            </form>

            <div className="mt-16 h-80 rounded-[2rem] bg-gray-100 overflow-hidden relative border border-gray-100 shadow-inner group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3932.339459524675!2d-40.505!3d-9.375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMjInMzAuMCJTIDQwwrAzMCcxOC4wIlc!5e0!3m2!1spt-BR!2sbr!4v1620150000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-xs font-bold text-gray-900">Clique para abrir no Google Maps</p>
                <a 
                  href="https://maps.google.com/?q=Av.+Mal.+Hermes+da+Fonseca+-+Antonio+Cassimiro,+Petrolina+-+PE,+56321-630"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-brand-600 font-black uppercase tracking-widest mt-1 block"
                >
                  Ver Rota
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
