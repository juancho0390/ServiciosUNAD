import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, HelpCircle, Phone, Mail, MessageSquare, ChevronDown, ChevronUp, ArrowRight, ExternalLink } from 'lucide-react';
import Modal from '../components/Modal';

export default function Ayuda() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setSearchQuery('');
      alert(`Buscando ayuda para: "${searchQuery}"\n(Simulación de búsqueda)`);
    }, 800);
  };

  const faqs = [
    {
      q: '¿Cómo ingreso al Campus Virtual?',
      a: 'Para ingresar al Campus Virtual debes dirigirte a la página principal de la UNAD, hacer clic en "Campus Virtual" e ingresar con tu usuario y contraseña institucional. Si es tu primera vez, revisa el correo de bienvenida.'
    },
    {
      q: '¿Qué hago si olvidé mi contraseña?',
      a: 'En la pantalla de inicio de sesión del Campus Virtual, haz clic en "¿Olvidó su contraseña?". El sistema te enviará un enlace de recuperación a tu correo personal registrado.'
    },
    {
      q: '¿Cómo solicito un certificado de notas?',
      a: 'Los certificados se solicitan a través del Fondo Universitario de Servicios (FUS) en la sección de "Trámites". Debes generar el recibo, realizar el pago y el certificado llegará a tu correo institucional.'
    },
    {
      q: '¿Dónde encuentro el material de estudio?',
      a: 'Dentro de cada curso en el Campus Virtual, dirígete al entorno de "Aprendizaje". Allí encontrarás el Syllabus y las referencias bibliográficas requeridas para cada unidad.'
    },
    {
      q: '¿Cómo me contacto con mi tutor?',
      a: 'Puedes contactar a tu tutor a través del correo interno del curso, los foros de trabajo colaborativo, o mediante la herramienta Teams institucional utilizando su correo de la UNAD.'
    }
  ];

  return (
    <div className="flex flex-col h-full gap-6">
      
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title="Redirigiendo al SAU"
        icon={ExternalLink}
      >
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-16 h-16 border-4 border-unad-gold border-t-transparent rounded-full animate-spin mb-6"></div>
          <p className="text-xl font-bold text-slate-900 mb-2">Abriendo Sistema de Atención</p>
          <p className="text-slate-500">Serás redirigido al Sistema de Atención al Usuario (SAU) donde podrás radicar tus PQRS y solicitudes formales.</p>
        </div>
      </Modal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Header / Search */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="col-span-1 lg:col-span-3 bg-unad-blue rounded-[2rem] p-8 md:p-12 shadow-xl shadow-unad-blue/20 relative overflow-hidden flex flex-col items-center text-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-unad-gold/10 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="w-16 h-16 bg-unad-gold text-unad-blue rounded-2xl flex items-center justify-center shadow-lg mb-6 relative z-10">
            <HelpCircle size={32} strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-4 relative z-10">¿En qué podemos ayudarte?</h1>
          <p className="text-lg text-blue-100 max-w-2xl mb-8 relative z-10">Busca entre nuestras guías, preguntas frecuentes o contacta directamente con nuestro equipo de soporte.</p>
          
          <form onSubmit={handleSearch} className="relative w-full max-w-2xl z-10 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-unad-blue transition-colors" size={24} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Escribe tu pregunta o palabra clave..." 
              className="w-full pl-14 pr-4 py-4 bg-white rounded-2xl shadow-lg border-2 border-transparent focus:border-unad-gold focus:ring-4 focus:ring-unad-gold/20 transition-all outline-none text-slate-700 text-lg" 
            />
            {isSearching && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 border-2 border-unad-blue border-t-transparent rounded-full animate-spin"></div>
            )}
          </form>
        </motion.div>

        {/* FAQs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="col-span-1 lg:col-span-2 bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
            <MessageSquare className="text-unad-blue" /> Preguntas Frecuentes
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === idx ? 'border-unad-blue shadow-md bg-blue-50/30' : 'border-slate-100 hover:border-slate-200 bg-white'}`}
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className={`font-bold pr-4 ${openFaq === idx ? 'text-unad-blue' : 'text-slate-700'}`}>{faq.q}</span>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openFaq === idx ? 'bg-unad-blue text-white' : 'bg-slate-100 text-slate-400'}`}>
                    {openFaq === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-100/50 mt-2">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Channels */}
        <div className="col-span-1 lg:col-span-1 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="bg-slate-900 rounded-[2rem] p-8 shadow-2xl text-white relative overflow-hidden flex-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-unad-gold/20 rounded-full filter blur-2xl"></div>
            <h3 className="text-xl font-bold mb-6 relative z-10">Canales de Atención</h3>
            
            <div className="space-y-4 relative z-10">
              <a href="tel:018000115223" className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Línea Nacional</p>
                  <p className="text-slate-400 text-xs mt-1">01 8000 115223</p>
                </div>
              </a>
              
              <a href="mailto:soporte@unad.edu.co" className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Correo Soporte</p>
                  <p className="text-slate-400 text-xs mt-1">soporte@unad.edu.co</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
            className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100 text-center"
          >
            <div className="w-16 h-16 bg-blue-50 text-unad-blue rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ExternalLink size={28} />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Sistema de Atención al Usuario</h3>
            <p className="text-sm text-slate-500 mb-6">Radica tus PQRS y solicitudes formales a través del SAU.</p>
            <button onClick={() => setModalOpen(true)} className="w-full py-3 bg-unad-blue hover:bg-unad-blue-dark text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
              Ir al SAU <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
