
import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, MapPin, Phone, Instagram, Facebook, ArrowRight, CheckCircle2, Clock, Calendar, Zap, Target, Award } from 'lucide-react';
import { GYM_NAME, WHATSAPP_NUMBER, FEATURES, PLANS, HOURS, getIcon, GYM_ADDRESS, GYM_PHONE, MAPS_URL } from './constants';

type Tab = 'home' | 'sobre' | 'planos' | 'horarios' | 'contato';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getWhatsAppLink = (message: string) => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const navLinks: { name: string; id: Tab }[] = [
    { name: 'Início', id: 'home' },
    { name: 'Sobre', id: 'sobre' },
    { name: 'Planos', id: 'planos' },
    { name: 'Horários', id: 'horarios' },
    { name: 'Contato', id: 'contato' },
  ];

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 selection:bg-emerald-500 selection:text-zinc-950">
      {/* Header Adaptável */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled || activeTab !== 'home' || isMenuOpen ? 'bg-zinc-950/95 backdrop-blur-2xl border-b border-zinc-800/50 py-3' : 'bg-transparent py-4 md:py-6'}`}>
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
          <button onClick={() => handleTabChange('home')} className="group flex items-center gap-2 md:gap-3">
            <div className="bg-emerald-500 p-1.5 md:p-2 rounded-lg md:rounded-xl group-hover:rotate-[15deg] transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              <Zap className="text-zinc-950 fill-current" size={20} />
            </div>
            <span className="text-xl md:text-2xl font-black tracking-tighter text-white uppercase italic">Titanium<span className="text-emerald-500">.</span></span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-1 lg:gap-2 items-center">
            {navLinks.map((link) => (
              <button 
                key={link.id} 
                onClick={() => handleTabChange(link.id)} 
                className={`px-3 lg:px-5 py-2 text-[9px] lg:text-[10px] font-black uppercase tracking-[0.25em] transition-all rounded-full ${activeTab === link.id ? 'text-emerald-500 bg-emerald-500/10' : 'text-zinc-500 hover:text-white'}`}
              >
                {link.name}
              </button>
            ))}
            <a 
              href={getWhatsAppLink('Olá! Gostaria de fazer minha matrícula e começar a treinar agora.')}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 lg:ml-6 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black px-5 lg:px-7 py-3 rounded-xl text-[10px] lg:text-xs transition-all uppercase tracking-widest hover:-translate-y-0.5 shadow-lg shadow-emerald-500/20 active:translate-y-0"
            >
              Matricule-se
            </a>
          </nav>

          <button className="md:hidden text-emerald-500 p-2 z-50" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Backdrop (Fundo escuro e borrado ao abrir menu) */}
        {isMenuOpen && (
          <div 
            className="md:hidden fixed inset-0 bg-black/80 backdrop-blur-md z-30 transition-opacity duration-300"
            onClick={() => setIsMenuOpen(false)}
          />
        )}

        {/* Mobile Menu (Drawer Lateral - Preto Sólido) */}
        <div className={`md:hidden fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] z-40 bg-black border-l border-zinc-800 transition-transform duration-300 ease-in-out shadow-2xl ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
           <div className="flex flex-col h-full pt-24 px-6 pb-8">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <button 
                    key={link.id} 
                    onClick={() => handleTabChange(link.id)} 
                    className={`text-2xl font-black text-left py-4 tracking-tighter uppercase italic border-b border-zinc-800/50 ${activeTab === link.id ? 'text-emerald-500' : 'text-zinc-500'}`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>
              <div className="mt-auto space-y-4">
                <a 
                  href={getWhatsAppLink('Olá! Gostaria de informações sobre a academia.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center bg-emerald-500 text-zinc-950 font-black py-4 rounded-xl text-lg uppercase italic tracking-tighter shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform"
                >
                  Chamar no Whats
                </a>
              </div>
           </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <section className="relative min-h-screen flex items-center overflow-hidden py-20">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-20 scale-110 animate-pulse-slow grayscale" 
                alt="Gym High Impact"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent"></div>
              <div className="absolute top-1/4 -left-20 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-emerald-500/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
              <div className="max-w-5xl">
                <div className="flex items-center gap-2 mb-6 md:mb-8 bg-zinc-900/50 border border-zinc-800/50 w-fit px-4 py-2 rounded-xl backdrop-blur-md">
                   <Target className="text-emerald-500" size={16} />
                   <span className="text-emerald-400 font-black text-[9px] md:text-[10px] uppercase tracking-[0.3em]">Performance Máxima</span>
                </div>
                
                <h1 className="text-4xl sm:text-6xl md:text-8xl font-black leading-[0.95] mb-8 md:mb-10 tracking-tighter uppercase italic">
                   TRANSFORME <br />
                   <span className="text-emerald-500">SUA DOR EM</span> <br />
                   <span className="relative inline-block text-white">
                      PODER<span className="text-emerald-500">.</span>
                      <div className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-2 md:h-3 bg-emerald-500/20 rounded-full blur-md"></div>
                   </span>
                </h1>
                
                <p className="text-zinc-500 text-lg md:text-2xl mb-10 md:mb-14 max-w-2xl font-medium leading-relaxed">
                  A elite do treinamento em São Paulo. Infraestrutura premium, metodologia científica e suporte para chegar no topo.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
                  <button 
                    onClick={() => handleTabChange('planos')}
                    className="w-full sm:w-auto group flex items-center justify-center gap-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black px-8 md:px-14 py-5 md:py-7 rounded-2xl md:rounded-3xl text-xl md:text-2xl transition-all hover:scale-105 shadow-xl shadow-emerald-500/20"
                  >
                    PLANOS
                    <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </button>
                  <button 
                    onClick={() => handleTabChange('horarios')}
                    className="w-full sm:w-auto text-white font-black px-8 py-5 text-lg uppercase tracking-widest hover:text-emerald-500 transition-colors"
                  >
                    Ver Horários
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* As outras abas (horarios, planos, sobre, contato) permanecem idênticas ao código anterior para manter a funcionalidade */}
        {activeTab === 'horarios' && (
          <section className="py-16 md:py-24 bg-zinc-950 relative overflow-hidden animate-fade-in">
            <div className="container mx-auto px-4 sm:px-6 relative z-10">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16 md:mb-24">
                  <div className="inline-block p-3 md:p-4 bg-emerald-500/10 rounded-2xl md:rounded-3xl text-emerald-500 mb-6">
                    <Clock size={32} className="md:w-12 md:h-12 animate-pulse" />
                  </div>
                  <h3 className="text-4xl md:text-8xl font-black text-white tracking-tighter mb-6 md:mb-8 italic uppercase">PONTUALIDADE <br/><span className="text-emerald-500 italic">E PERFORMANCE.</span></h3>
                  <p className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto font-medium">Janelas de tempo reservadas para sua evolução.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {HOURS.map((h, i) => (
                    <div key={i} className={`group relative p-8 md:p-10 rounded-3xl md:rounded-[40px] border transition-all duration-500 ${h.hours === 'Fechado' ? 'bg-zinc-900/20 border-zinc-900 opacity-50' : 'bg-zinc-900 border-zinc-800 hover:border-emerald-500/40 hover:bg-zinc-800/80 shadow-2xl'}`}>
                      <div className="mb-8 md:mb-12 flex justify-between items-start">
                         <span className="text-zinc-500 font-black text-[10px] uppercase tracking-[0.3em]">Expediente</span>
                         <div className={`w-2.5 h-2.5 rounded-full ${h.hours === 'Fechado' ? 'bg-zinc-700' : 'bg-emerald-500'}`}></div>
                      </div>
                      <h4 className="text-2xl md:text-3xl font-black text-white mb-2 md:mb-4 tracking-tight">{h.day}</h4>
                      <p className={`text-3xl md:text-4xl font-black tracking-tighter ${h.hours === 'Fechado' ? 'text-zinc-700' : 'text-emerald-400'}`}>
                        {h.hours}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'planos' && (
          <section className="py-16 md:py-24 animate-fade-in">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="text-center mb-16 md:mb-24">
                <h2 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.4em] mb-4">Investimento</h2>
                <h3 className="text-4xl md:text-8xl font-black text-white tracking-tighter mb-6 md:mb-8 italic uppercase">O PREÇO DA <br/><span className="text-emerald-500">VITÓRIA.</span></h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {PLANS.map((plan) => (
                  <div key={plan.id} className={`p-8 md:p-12 rounded-[32px] md:rounded-[48px] border transition-all duration-500 flex flex-col ${plan.isHighlighted ? 'bg-emerald-500 border-emerald-400 md:scale-105 shadow-2xl' : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'}`}>
                    <div className="mb-8 md:mb-10">
                      <h4 className={`text-2xl md:text-3xl font-black mb-1 ${plan.isHighlighted ? 'text-zinc-950' : 'text-white'}`}>{plan.name}</h4>
                      <p className={`${plan.isHighlighted ? 'text-zinc-900/60' : 'text-zinc-500'} text-[10px] font-black uppercase tracking-[0.2em]`}>{plan.duration}</p>
                    </div>
                    <div className="mb-8 md:mb-12">
                      <span className={`text-5xl md:text-6xl font-black ${plan.isHighlighted ? 'text-zinc-950' : 'text-white'}`}>R$ {plan.price.split(',')[0]}</span>
                      <span className={`text-xl md:text-2xl font-bold ${plan.isHighlighted ? 'text-zinc-900/80' : 'text-zinc-500'}`}>,{plan.price.split(',')[1]}</span>
                    </div>
                    <ul className="space-y-4 md:space-y-6 mb-10 md:mb-14 flex-grow">
                      {plan.benefits.map((benefit, i) => (
                        <li key={i} className={`flex items-center gap-3 md:gap-4 text-sm md:text-base font-bold ${plan.isHighlighted ? 'text-zinc-950' : 'text-zinc-400'}`}>
                          <CheckCircle2 size={18} className={plan.isHighlighted ? 'text-zinc-950' : 'text-emerald-500'} />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <a 
                      href={getWhatsAppLink(`Olá! Quero selecionar o plano ${plan.name} e começar meu treinamento na Titanium.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-5 md:py-6 rounded-2xl md:rounded-3xl font-black text-center text-lg md:text-xl transition-all ${plan.isHighlighted ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-950 hover:bg-emerald-500'}`}
                    >
                      SELECIONAR PLANO
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'sobre' && (
          <section className="py-16 md:py-24 animate-fade-in overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
                  <div className="relative order-2 lg:order-1 px-4 lg:px-0">
                    <div className="aspect-square rounded-[40px] md:rounded-[60px] overflow-hidden lg:rotate-2 bg-zinc-900 border border-zinc-800">
                       <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop" className="w-full h-full object-cover grayscale transition-all duration-700" />
                    </div>
                    <div className="absolute -bottom-6 md:-bottom-10 -right-2 md:-right-10 bg-emerald-500 text-zinc-950 p-6 md:p-12 rounded-3xl md:rounded-[40px] shadow-2xl lg:-rotate-3">
                       <p className="text-3xl md:text-5xl font-black mb-1 leading-none">100%</p>
                       <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Foco em Resultados</p>
                    </div>
                  </div>
                  <div className="order-1 lg:order-2">
                    <h2 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.5em] mb-4 md:mb-6">Nossa Identidade</h2>
                    <h3 className="text-3xl md:text-7xl font-black text-white mb-6 md:mb-10 tracking-tighter leading-tight italic uppercase text-balance">MAIS QUE <span className="text-emerald-500 italic">FERRO.</span> <br/>UMA COMUNIDADE.</h3>
                    <div className="space-y-6 md:space-y-8 text-zinc-500 text-lg md:text-xl font-medium leading-relaxed">
                       <p>A Titanium Fitness é um santuário de autotransformação focado na excelência física e mental.</p>
                       <div className="grid grid-cols-2 gap-6 md:gap-10 pt-4 md:pt-8">
                          <div>
                             <h5 className="text-white font-black text-2xl md:text-3xl mb-1 md:mb-2 uppercase tracking-tighter italic">500m²</h5>
                             <p className="text-zinc-600 font-bold uppercase text-[9px] tracking-widest">Área de Treino</p>
                          </div>
                          <div>
                             <h5 className="text-white font-black text-2xl md:text-3xl mb-1 md:mb-2 uppercase tracking-tighter italic">Top 1%</h5>
                             <p className="text-zinc-600 font-bold uppercase text-[9px] tracking-widest">Equipamentos</p>
                          </div>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </section>
        )}

        {activeTab === 'contato' && (
          <section className="py-16 md:py-24 animate-fade-in">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24">
                <div>
                  <h2 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.5em] mb-4 md:mb-6">Atendimento</h2>
                  <h3 className="text-4xl md:text-8xl font-black text-white mb-8 md:mb-12 tracking-tighter italic uppercase">ESTAMOS <br/><span className="text-emerald-500">AQUI.</span></h3>
                  
                  <div className="space-y-8 md:space-y-12">
                    <a 
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-4 md:gap-8 group cursor-pointer items-center"
                    >
                      <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-zinc-900 border border-zinc-800 rounded-2xl md:rounded-[30px] flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-all duration-500">
                        <MapPin size={28} className="md:w-8 md:h-8" />
                      </div>
                      <div>
                        <h4 className="text-xl md:text-2xl font-black text-white mb-1 group-hover:text-emerald-500 transition-colors uppercase italic">Localização</h4>
                        <p className="text-zinc-500 text-sm md:text-lg font-medium max-w-xs">{GYM_ADDRESS}</p>
                        <p className="text-emerald-500/60 text-[10px] font-bold uppercase tracking-widest mt-1 md:opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">Abrir no GPS <ArrowRight size={12} /></p>
                      </div>
                    </a>

                    <div className="flex gap-4 md:gap-8 group items-center">
                      <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-zinc-900 border border-zinc-800 rounded-2xl md:rounded-[30px] flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-all duration-500">
                        <Phone size={28} className="md:w-8 md:h-8" />
                      </div>
                      <div>
                        <h4 className="text-xl md:text-2xl font-black text-white mb-1 uppercase italic">Telefone</h4>
                        <p className="text-zinc-500 text-sm md:text-lg font-medium">{GYM_PHONE}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative">
                   <div className="bg-zinc-900 rounded-[40px] md:rounded-[60px] p-8 md:p-16 border border-zinc-800 relative z-10 shadow-2xl">
                      <h4 className="text-3xl md:text-4xl font-black text-white mb-6 md:mb-8 italic uppercase italic">CONVERSE COM A GENTE</h4>
                      <p className="text-zinc-500 text-lg md:text-xl mb-8 md:mb-12 font-medium leading-relaxed">Tire suas dúvidas e agende sua visita hoje mesmo.</p>
                      <a 
                        href={getWhatsAppLink('Olá! Gostaria de falar com a administração da academia Titanium.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-4 w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black py-6 md:py-9 rounded-2xl md:rounded-[32px] text-xl md:text-3xl transition-all hover:scale-[1.02] shadow-xl italic tracking-tighter"
                      >
                        <MessageCircle size={24} className="md:w-9 md:h-9" />
                        CHAMAR AGORA
                      </a>
                      <p className="text-center text-zinc-600 font-bold uppercase text-[9px] tracking-[0.4em] mt-6 md:mt-8">Resposta em tempo real</p>
                   </div>
                   <div className="absolute -bottom-6 -right-6 w-full h-full bg-emerald-500/5 rounded-[40px] md:rounded-[60px] -z-0"></div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="py-12 md:py-16 bg-zinc-950 border-t border-zinc-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10">
            <div className="flex items-center gap-3">
               <div className="bg-zinc-900 p-2 rounded-lg">
                  <Zap className="text-emerald-500" size={20} />
               </div>
               <span className="text-xl font-black text-white uppercase italic tracking-tighter">Titanium<span className="text-emerald-500">.</span></span>
            </div>
            
            <div className="flex gap-8 md:gap-12">
               <a href="#" className="text-zinc-600 hover:text-emerald-500 transition-colors"><Instagram size={24} /></a>
               <a href="#" className="text-zinc-600 hover:text-emerald-500 transition-colors"><Facebook size={24} /></a>
            </div>

            <p className="text-zinc-700 font-black uppercase text-[9px] tracking-[0.5em] text-center md:text-right italic">© {new Date().getFullYear()} Titanium Network</p>
          </div>
        </div>
      </footer>

      <a 
        href={getWhatsAppLink('Olá! Estou navegando no site e gostaria de tirar uma dúvida.')}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[100] bg-emerald-500 text-zinc-950 p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl hover:scale-110 transition-transform active:scale-95 group"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} className="md:w-8 md:h-8 group-hover:rotate-12 transition-transform" />
      </a>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.15; transform: scale(1.1); }
          50% { opacity: 0.25; transform: scale(1.15); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 10s infinite ease-in-out;
        }
        html {
          scrollbar-width: thin;
          scrollbar-color: #10b981 #09090b;
          -webkit-tap-highlight-color: transparent;
        }
      `}</style>
    </div>
  );
};

export default App;
