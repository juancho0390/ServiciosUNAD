import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, FileSignature, FileText, CreditCard, GraduationCap, Clock, ArrowRight, CheckCircle2, AlertCircle, Download } from 'lucide-react';
import Modal from '../components/Modal';

export default function Tramites() {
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

  const startProcedure = (title: string) => {
    setModalInfo({
      isOpen: true,
      title: `Iniciar Trámite: ${title}`,
      icon: FileSignature,
      content: (
        <div className="space-y-4">
          <p className="text-slate-600">Estás a punto de iniciar una solicitud para <strong>{title}</strong>. Por favor, asegúrate de cumplir con los requisitos previos.</p>
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex gap-3 items-start">
            <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-amber-800">Algunos trámites pueden generar cobros adicionales o requerir tiempos de procesamiento de hasta 15 días hábiles.</p>
          </div>
          <button onClick={() => {
            setModalInfo({
              isOpen: true,
              title: 'Trámite Iniciado',
              icon: CheckCircle2,
              content: (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <p className="text-xl font-bold text-slate-900 mb-2">Solicitud Creada</p>
                  <p className="text-slate-500 mb-6">El número de radicado es <strong>#REQ-89012</strong>. Puedes hacer seguimiento en la sección "Mis Solicitudes".</p>
                  <button onClick={() => setModalInfo({isOpen: false, title: '', content: null})} className="px-6 py-2 bg-unad-blue text-white rounded-xl font-bold">Entendido</button>
                </div>
              )
            });
          }} className="w-full py-3 bg-unad-blue hover:bg-unad-blue-dark text-white font-bold rounded-xl transition-colors mt-4">
            Continuar con la solicitud
          </button>
        </div>
      )
    });
  };

  const categories = [
    {
      title: 'Certificados',
      icon: FileText,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
      items: ['Certificado de Notas', 'Certificado de Estudio', 'Certificado de Terminación de Materias']
    },
    {
      title: 'Novedades Académicas',
      icon: Clock,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
      items: ['Aplazamiento de Semestre', 'Cambio de Programa', 'Cancelación de Cursos']
    },
    {
      title: 'Trámites Financieros',
      icon: CreditCard,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
      items: ['Devolución de Saldos', 'Descuentos Electorales', 'Generación de Recibos']
    },
    {
      title: 'Proceso de Grado',
      icon: GraduationCap,
      color: 'text-purple-600 bg-purple-50 border-purple-100',
      items: ['Inscripción Opción de Grado', 'Revisión de Carpeta', 'Inscripción a Ceremonia']
    }
  ];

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
        
        {/* Hero Search Section */}
        <motion.div 
          variants={itemVariants}
          className="col-span-1 md:col-span-3 lg:col-span-3 relative rounded-[2rem] p-8 md:p-12 overflow-hidden shadow-xl shadow-unad-blue/10 bg-unad-blue text-white flex flex-col justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-unad-blue via-unad-blue-dark to-slate-900 z-0"></div>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-unad-gold/10 rounded-full mix-blend-overlay filter blur-[60px] translate-x-1/3 -translate-y-1/3"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-unad-gold font-bold text-sm mb-6">
              <FileSignature size={18} />
              Fondo Universitario de Servicios (FUS)
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
              Gestiona tus trámites de forma <span className="text-transparent bg-clip-text bg-gradient-to-r from-unad-gold to-yellow-200">ágil y segura</span>
            </h1>
            
            <div className="relative w-full max-w-2xl group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-unad-blue transition-colors z-10" size={24} />
              <input 
                type="text" 
                placeholder="¿Qué trámite necesitas realizar?" 
                className="w-full pl-14 pr-4 py-4 bg-white/95 backdrop-blur-sm border-2 border-transparent focus:border-unad-gold focus:ring-4 focus:ring-unad-gold/20 rounded-2xl transition-all outline-none text-slate-800 text-lg shadow-2xl" 
              />
            </div>
          </div>
        </motion.div>

        {/* Status Widget */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-3 lg:col-span-1 bg-white rounded-[2rem] p-6 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Clock className="text-unad-blue" size={20} /> Mis Solicitudes
          </h3>
          <div className="flex-1 flex flex-col justify-center">
            <div className="p-4 rounded-xl border border-blue-100 bg-blue-50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-unad-blue"></div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-unad-blue bg-white px-2 py-1 rounded-md shadow-sm">#REQ-45892</span>
                <span className="text-xs font-bold text-amber-600 bg-amber-100 px-2 py-1 rounded-md">En Proceso</span>
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Certificado de Notas</h4>
              <p className="text-xs text-slate-500">Radicado el 10 Mar 2026</p>
            </div>
          </div>
          <button onClick={() => setModalInfo({isOpen: true, title: 'Historial de Solicitudes', content: <p>Aquí verías el historial completo de tus trámites.</p>})} className="mt-4 w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl transition-colors border border-slate-200 text-sm">
            Ver historial completo
          </button>
        </motion.div>

        {/* Categories Grid */}
        {categories.map((category, idx) => (
          <motion.div key={idx} variants={itemVariants} className="col-span-1 md:col-span-1 lg:col-span-1 bg-white rounded-[2rem] p-6 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 border ${category.color}`}>
              <category.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{category.title}</h3>
            <ul className="space-y-3 flex-1">
              {category.items.map((item, i) => (
                <li key={i}>
                  <button onClick={() => startProcedure(item)} className="w-full flex items-center justify-between text-left group">
                    <span className="text-sm font-medium text-slate-600 group-hover:text-unad-blue transition-colors">{item}</span>
                    <ArrowRight size={14} className="text-slate-300 group-hover:text-unad-blue group-hover:translate-x-1 transition-all" />
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* Info Banner */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-3 lg:col-span-4 bg-slate-900 rounded-[2rem] p-8 shadow-2xl text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-unad-gold/10 rounded-full filter blur-3xl"></div>
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
              <FileText size={24} className="text-unad-gold" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Manual del Usuario FUS</h3>
              <p className="text-slate-400 text-sm">Descarga la guía paso a paso para radicar tus solicitudes correctamente.</p>
            </div>
          </div>
          <button onClick={() => setModalInfo({isOpen: true, title: 'Descargando Manual', icon: Download, content: <div className="text-center py-8"><div className="w-16 h-16 border-4 border-unad-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div><p className="font-bold">Preparando PDF...</p></div>})} className="relative z-10 px-6 py-3 bg-unad-gold hover:bg-yellow-500 text-slate-900 font-bold rounded-xl transition-colors whitespace-nowrap">
            Descargar Manual
          </button>
        </motion.div>

      </motion.div>
    </div>
  );
}
