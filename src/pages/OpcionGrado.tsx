import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { GraduationCap, CheckCircle2, FileText, Download, PlayCircle, Info, Target, Briefcase, BookOpen, ArrowRight } from 'lucide-react';
import Modal from '../components/Modal';

export default function OpcionGrado() {
  const [activeTab, setActiveTab] = useState('proyecto');
  const [modalInfo, setModalInfo] = useState<{isOpen: boolean, file: string}>({isOpen: false, file: ''});
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const handleDownload = (name: string) => {
    setModalInfo({ isOpen: true, file: name });
    setTimeout(() => setModalInfo({ isOpen: false, file: '' }), 2000);
  };

  return (
    <div className="flex flex-col h-full gap-6 max-w-6xl mx-auto w-full">
      <Modal 
        isOpen={modalInfo.isOpen} 
        onClose={() => setModalInfo({ isOpen: false, file: '' })} 
        title="Descargando Documento"
        icon={Download}
      >
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-16 h-16 border-4 border-unad-blue border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-lg font-bold text-slate-900">Preparando descarga...</p>
          <p className="text-slate-500">{modalInfo.file}</p>
        </div>
      </Modal>

      <Modal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        title="Opciones de Grado UNAD"
        icon={PlayCircle}
        maxWidth="max-w-4xl"
      >
        <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
            title="Video Explicativo" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
      </Modal>

      {/* Header Bento */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-emerald-600 rounded-[2rem] p-8 md:p-12 shadow-xl shadow-emerald-600/20 relative overflow-hidden text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/20 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-800/20 rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-100 font-semibold text-sm mb-6">
            <GraduationCap size={16} /> Ruta de Inducción
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Opciones de Grado</h1>
          <p className="text-lg text-emerald-50 font-light leading-relaxed">
            Conoce las diferentes alternativas que la UNAD te ofrece para culminar tu proceso formativo y obtener tu título profesional, aplicando los conocimientos adquiridos.
          </p>
        </div>
        <div className="relative z-10 shrink-0">
          <Link to="/test-opcion-grado" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-emerald-50 text-emerald-700 font-bold rounded-2xl transition-all shadow-xl hover:scale-105">
            Realizar Test <ArrowRight size={20} />
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Definition / Video Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-white rounded-[2rem] p-6 md:p-8 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col md:flex-row gap-8 items-center"
        >
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Info className="text-emerald-600" /> Definición Institucional
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              La opción de grado es un proceso académico que permite al estudiante demostrar la integración de las competencias desarrolladas durante su formación, mediante la aplicación de conocimientos en la solución de problemas reales o la profundización en un área específica.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl font-bold text-sm">
              <CheckCircle2 size={18} /> Requisito: 75% de créditos aprobados
            </div>
          </div>
          <div className="w-full md:w-64 aspect-video md:aspect-square bg-slate-900 rounded-2xl overflow-hidden relative group shadow-lg shrink-0 cursor-pointer" onClick={() => setIsVideoModalOpen(true)}>
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Grado" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-16 h-16 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 border border-white/30">
                <PlayCircle size={32} className="fill-current" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Requirements */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-1 bg-slate-900 rounded-[2rem] p-8 shadow-2xl text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full filter blur-2xl"></div>
          <h3 className="text-xl font-bold mb-6 relative z-10">Requisitos Generales</h3>
          <ul className="space-y-4 relative z-10">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-slate-300 text-sm">Haber cursado y aprobado el porcentaje de créditos exigido según la opción.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-slate-300 text-sm">Estar a paz y salvo por todo concepto con la Universidad.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-slate-300 text-sm">Aprobar el curso de Cátedra Unadista.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-slate-300 text-sm">Cumplir con el requisito de lengua extranjera (si aplica).</span>
            </li>
          </ul>
        </motion.div>

        {/* Tabs Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100"
        >
          <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-100 pb-4">
            <button 
              onClick={() => setActiveTab('proyecto')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'proyecto' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Target size={16} /> Proyecto Aplicado
            </button>
            <button 
              onClick={() => setActiveTab('diplomado')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'diplomado' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <BookOpen size={16} /> Diplomado
            </button>
            <button 
              onClick={() => setActiveTab('pasantia')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'pasantia' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Briefcase size={16} /> Pasantía
            </button>
          </div>

          <div className="min-h-[200px]">
            {activeTab === 'proyecto' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Proyecto Aplicado</h3>
                <p className="text-slate-600 leading-relaxed">Permite al estudiante el diseño de proyectos para una transferencia social de conocimiento que contribuya de manera innovadora a la solución de problemas focalizados.</p>
                <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100 mt-4">
                  <h4 className="font-bold text-emerald-700 mb-3">Características:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Requiere 75% de créditos aprobados.</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Puede realizarse de forma individual o en grupos (máx. 3).</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Exige sustentación pública ante jurados.</li>
                  </ul>
                </div>
              </motion.div>
            )}
            {activeTab === 'diplomado' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Diplomado de Profundización</h3>
                <p className="text-slate-600 leading-relaxed">Opción que permite al estudiante actualizar, complementar, apropiar o profundizar nuevos aprendizajes en un campo determinado del conocimiento.</p>
                <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 mt-4">
                  <h4 className="font-bold text-blue-700 mb-3">Características:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-blue-500 shrink-0 mt-0.5" /> Requiere 90% de créditos aprobados.</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-blue-500 shrink-0 mt-0.5" /> Tiene un costo adicional equivalente a 10 créditos académicos.</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-blue-500 shrink-0 mt-0.5" /> Se aprueba con una calificación mínima de 3.0.</li>
                  </ul>
                </div>
              </motion.div>
            )}
            {activeTab === 'pasantia' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Pasantía</h3>
                <p className="text-slate-600 leading-relaxed">Práctica profesional realizada por el estudiante para poner en práctica, actualizar y fortalecer sus competencias, establecer redes de cooperación interinstitucional y fortalecer su formación integral.</p>
                <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 mt-4">
                  <h4 className="font-bold text-amber-700 mb-3">Características:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" /> Requiere 90% de créditos aprobados.</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" /> Duración mínima de 640 horas (aprox. 4 meses).</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" /> Requiere convenio interinstitucional vigente.</li>
                  </ul>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Downloads */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-1 bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col"
        >
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <FileText className="text-emerald-600" /> Documentos
          </h3>
          <div className="space-y-3 flex-1">
            <button onClick={() => handleDownload('Acuerdo_Opciones_Grado.pdf')} className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all group">
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-slate-400 group-hover:text-emerald-600" />
                <span className="text-sm font-semibold text-slate-700 group-hover:text-emerald-600">Acuerdo 029 (Opciones de Grado)</span>
              </div>
              <Download size={16} className="text-slate-300 group-hover:text-emerald-600" />
            </button>
            <button onClick={() => handleDownload('Formato_Propuesta_Proyecto.pdf')} className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all group">
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-slate-400 group-hover:text-emerald-600" />
                <span className="text-sm font-semibold text-slate-700 group-hover:text-emerald-600">Formato Propuesta Proyecto</span>
              </div>
              <Download size={16} className="text-slate-300 group-hover:text-emerald-600" />
            </button>
            <button onClick={() => handleDownload('Guia_Pasantias.pdf')} className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all group">
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-slate-400 group-hover:text-emerald-600" />
                <span className="text-sm font-semibold text-slate-700 group-hover:text-emerald-600">Guía de Pasantías</span>
              </div>
              <Download size={16} className="text-slate-300 group-hover:text-emerald-600" />
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
