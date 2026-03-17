import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Briefcase, ArrowRight, Sparkles, Compass, BarChart3, Clock, Award, Bell, Calendar, MonitorPlay, Mail, FileText, Globe } from 'lucide-react';
import Modal from '../components/Modal';

export default function Temario() {
  const [modalInfo, setModalInfo] = useState<{isOpen: boolean, title: string, content: React.ReactNode, icon?: any}>({isOpen: false, title: '', content: null});

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const handleExternalLink = (name: string) => {
    setModalInfo({
      isOpen: true,
      title: 'Redirigiendo...',
      icon: Globe,
      content: (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-16 h-16 border-4 border-unad-blue border-t-transparent rounded-full animate-spin mb-6"></div>
          <p className="text-xl font-bold text-slate-900 mb-2">Abriendo {name}</p>
          <p className="text-slate-500">Serás redirigido a la plataforma externa en unos segundos. Por favor, asegúrate de tener tus credenciales a la mano.</p>
        </div>
      )
    });
  };

  const handleEventClick = (title: string, date: string, desc: string) => {
    setModalInfo({
      isOpen: true,
      title: 'Detalle del Evento',
      icon: Calendar,
      content: (
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <p className="text-sm font-bold text-unad-blue uppercase tracking-wider mb-1">{date}</p>
            <h4 className="text-xl font-bold text-slate-900 mb-2">{title}</h4>
            <p className="text-slate-700 leading-relaxed">{desc}</p>
          </div>
          <p className="text-sm text-slate-500">Este evento es de carácter informativo. Puedes agregarlo a tu calendario personal para recibir recordatorios.</p>
          <button onClick={() => setModalInfo({isOpen: false, title: '', content: null})} className="w-full py-3 bg-unad-blue hover:bg-unad-blue-dark text-white font-bold rounded-xl transition-colors mt-4">
            Agregar a mi Calendario
          </button>
        </div>
      )
    });
  };

  return (
    <div className="flex flex-col h-full gap-6">
      <Modal 
        isOpen={modalInfo.isOpen} 
        onClose={() => setModalInfo({...modalInfo, isOpen: false})} 
        title={modalInfo.title}
        icon={modalInfo.icon}
      >
        {modalInfo.content}
      </Modal>

      <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(160px,auto)]">
        
        {/* Hero Section - Welcome Back */}
        <motion.div 
          variants={itemVariants}
          className="col-span-1 md:col-span-3 lg:col-span-3 relative rounded-[2rem] p-8 md:p-10 overflow-hidden shadow-xl shadow-unad-blue/10 bg-unad-blue text-white flex flex-col justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-unad-blue via-unad-blue-dark to-slate-900 z-0"></div>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-unad-gold/10 rounded-full mix-blend-overlay filter blur-[60px] translate-x-1/3 -translate-y-1/3 animate-pulse"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-unad-gold font-semibold text-sm mb-4">
                <Sparkles size={16} className="animate-pulse" />
                Semestre 2026-I
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-3 tracking-tight">
                Hola Juan, <span className="text-transparent bg-clip-text bg-gradient-to-r from-unad-gold to-yellow-200">bienvenido de vuelta</span>
              </h1>
              <p className="text-lg text-blue-100/90 font-light">
                Tienes <strong className="text-white">2 actividades pendientes</strong> esta semana. Continúa con tu ruta de inducción para alcanzar el 100%.
              </p>
            </div>
            
            {/* Quick Profile Stats */}
            <div className="flex gap-4 shrink-0">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center min-w-[100px]">
                <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Promedio</p>
                <p className="text-3xl font-extrabold text-white">4.8</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center min-w-[100px]">
                <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Créditos</p>
                <p className="text-3xl font-extrabold text-unad-gold">120</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Access / Tools */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-3 lg:col-span-1 row-span-1 bg-white rounded-[2rem] p-6 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <MonitorPlay className="text-unad-blue" size={20} /> Accesos Rápidos
          </h3>
          <div className="grid grid-cols-2 gap-3 flex-1">
            <button onClick={() => handleExternalLink('Campus Virtual')} className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MonitorPlay size={18} />
              </div>
              <span className="text-xs font-bold text-slate-700 text-center">Campus Virtual</span>
            </button>
            <button onClick={() => handleExternalLink('Correo Institucional')} className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-100 hover:border-emerald-200 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail size={18} />
              </div>
              <span className="text-xs font-bold text-slate-700 text-center">Correo Inst.</span>
            </button>
            <button onClick={() => handleExternalLink('Office 365')} className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-100 hover:border-amber-200 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText size={18} />
              </div>
              <span className="text-xs font-bold text-slate-700 text-center">Office 365</span>
            </button>
            <Link to="/tramites" className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-100 hover:border-purple-200 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen size={18} />
              </div>
              <span className="text-xs font-bold text-slate-700 text-center">Trámites FUS</span>
            </Link>
          </div>
        </motion.div>

        {/* Ruta de Inducción Title */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-3 lg:col-span-4 flex items-end justify-between mt-4 px-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Ruta de Inducción</h2>
            <p className="text-slate-500 text-sm mt-1">Módulos obligatorios para conocer los procesos académicos</p>
          </div>
        </motion.div>

        {/* Module 1: Homologaciones */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-1 lg:col-span-1">
          <Link to="/homologaciones" className="block h-full bg-white rounded-[2rem] p-6 shadow-xl shadow-slate-200/40 border border-slate-100 hover:border-blue-300 transition-all duration-500 group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full filter blur-2xl transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-500">
                  <BookOpen size={24} strokeWidth={2} />
                </div>
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-100 group-hover:translate-x-1 transition-all duration-300">
                  <ArrowRight size={16} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">Homologaciones</h3>
              <p className="text-slate-500 text-sm leading-relaxed flex-grow">Reconocimiento de estudios previos y convenios.</p>
            </div>
          </Link>
        </motion.div>

        {/* Module 2: Opciones de Grado */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-1 lg:col-span-1">
          <Link to="/opcion-grado" className="block h-full bg-white rounded-[2rem] p-6 shadow-xl shadow-slate-200/40 border border-slate-100 hover:border-emerald-300 transition-all duration-500 group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full filter blur-2xl transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform duration-500">
                  <GraduationCap size={24} strokeWidth={2} />
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-100 group-hover:translate-x-1 transition-all duration-300">
                  <ArrowRight size={16} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300">Opciones de Grado</h3>
              <p className="text-slate-500 text-sm leading-relaxed flex-grow">Alternativas para complementar tu formación.</p>
            </div>
          </Link>
        </motion.div>

        {/* Module 3: Componente Práctico */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-1 lg:col-span-1">
          <Link to="/componente-practico" className="block h-full bg-white rounded-[2rem] p-6 shadow-xl shadow-slate-200/40 border border-slate-100 hover:border-amber-300 transition-all duration-500 group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full filter blur-2xl transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform duration-500">
                  <Briefcase size={24} strokeWidth={2} />
                </div>
                <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-100 group-hover:translate-x-1 transition-all duration-300">
                  <ArrowRight size={16} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors duration-300">Componente Práctico</h3>
              <p className="text-slate-500 text-sm leading-relaxed flex-grow">Escenarios para fortalecer competencias aplicadas.</p>
            </div>
          </Link>
        </motion.div>

        {/* Upcoming Events / Notifications */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-3 lg:col-span-1 row-span-2 bg-slate-900 rounded-[2rem] p-6 shadow-xl text-white relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 w-48 h-48 bg-unad-gold/20 rounded-full filter blur-3xl"></div>
          <div className="relative z-10 flex-1 flex flex-col">
            <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2">
              <Bell size={18} className="text-unad-gold" /> Avisos y Eventos
            </h3>
            <div className="space-y-4 flex-1">
              <div 
                onClick={() => handleEventClick('Cierre de inscripciones para opciones de grado', '15 Marzo 2026', 'Recuerda que el plazo máximo para inscribir tu opción de grado a través del FUS es el 15 de marzo a las 11:59 PM. No habrá prórrogas.')}
                className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-colors"
              >
                <p className="text-xs text-unad-gold font-bold mb-1">15 Marzo 2026</p>
                <p className="text-sm font-medium text-white">Cierre de inscripciones para opciones de grado.</p>
              </div>
              <div 
                onClick={() => handleEventClick('Webconference: Inducción a laboratorios virtuales', '20 Marzo 2026', 'Sesión sincrónica para conocer el manejo de los simuladores y laboratorios remotos. Enlace de conexión disponible en el campus.')}
                className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <p className="text-xs text-blue-300 font-bold mb-1">20 Marzo 2026</p>
                <p className="text-sm font-medium text-slate-300">Webconference: Inducción a laboratorios virtuales.</p>
              </div>
              <div 
                onClick={() => handleEventClick('Nuevos convenios para pasantías', 'Nuevo Convenio', 'Se han firmado 5 nuevos convenios con empresas del sector tecnológico para el desarrollo de pasantías. Revisa el listado en el portal de prácticas.')}
                className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <p className="text-xs text-emerald-300 font-bold mb-1">Nuevo Convenio</p>
                <p className="text-sm font-medium text-slate-300">Conoce las nuevas empresas para pasantías.</p>
              </div>
            </div>
            <Link to="/calendario" className="mt-4 w-full py-3 bg-white/10 hover:bg-white/20 text-center rounded-xl text-sm font-bold transition-colors">
              Ver Calendario Completo
            </Link>
          </div>
        </motion.div>

        {/* Progress Widget */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-3 lg:col-span-3 bg-white rounded-[2rem] p-6 md:p-8 shadow-xl shadow-slate-200/40 border border-slate-100 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6 flex-1">
            <div className="w-16 h-16 rounded-full bg-unad-blue/10 flex items-center justify-center shrink-0">
              <BarChart3 size={32} className="text-unad-blue" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Progreso de Inducción</h3>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.5, delay: 0.5 }} className="bg-gradient-to-r from-unad-blue to-unad-gold h-full rounded-full"></motion.div>
              </div>
              <p className="text-sm text-slate-500 mt-2 font-medium">Has completado 3 de 3 módulos obligatorios.</p>
            </div>
          </div>
          <Link to="/progreso" className="hidden md:flex items-center gap-2 px-6 py-3 bg-slate-50 hover:bg-slate-100 text-unad-blue font-bold rounded-xl transition-colors border border-slate-200">
            Ver Detalles <ArrowRight size={18} />
          </Link>
        </motion.div>

      </motion.div>
    </div>
  );
}
