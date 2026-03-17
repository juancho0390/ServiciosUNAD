import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, CheckCircle2, FileText, ArrowRight, Download, PlayCircle, Info } from 'lucide-react';
import Modal from '../components/Modal';

export default function Homologaciones() {
  const [activeTab, setActiveTab] = useState('externa');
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
        title="Guía de Homologaciones UNAD"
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
        className="bg-unad-blue rounded-[2rem] p-8 md:p-12 shadow-xl shadow-unad-blue/20 relative overflow-hidden text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-unad-gold/20 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-unad-gold font-semibold text-sm mb-6">
            <BookOpen size={16} /> Ruta de Inducción
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Homologaciones</h1>
          <p className="text-lg text-blue-100 font-light leading-relaxed">
            El proceso de homologación permite el reconocimiento de los estudios previos cursados en otras instituciones de educación superior o dentro de la misma UNAD, facilitando tu avance académico.
          </p>
        </div>
        <div className="relative z-10 shrink-0">
          <Link to="/test-homologaciones" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-unad-gold hover:bg-yellow-500 text-unad-blue-dark font-bold rounded-2xl transition-all shadow-xl hover:scale-105">
            Realizar Test <ArrowRight size={20} />
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Video Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-white rounded-[2rem] p-6 md:p-8 shadow-xl shadow-slate-200/40 border border-slate-100"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <PlayCircle className="text-unad-blue" /> Video Explicativo
          </h2>
          <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden relative group shadow-lg cursor-pointer" onClick={() => setIsVideoModalOpen(true)}>
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Estudiantes" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-20 h-20 bg-unad-gold text-unad-blue-dark rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300">
                <PlayCircle size={40} className="fill-current" />
              </button>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="font-bold text-lg">Guía de Homologaciones UNAD</p>
              <p className="text-sm text-slate-300">Duración: 3:45</p>
            </div>
          </div>
        </motion.div>

        {/* Process Steps */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-1 bg-slate-900 rounded-[2rem] p-8 shadow-2xl text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-unad-gold/20 rounded-full filter blur-2xl"></div>
          <h3 className="text-xl font-bold mb-6 relative z-10">Proceso General</h3>
          <div className="space-y-6 relative z-10">
            {[
              { step: 1, title: 'Solicitud', desc: 'Radicar a través del FUS' },
              { step: 2, title: 'Revisión', desc: 'Análisis por el comité de programa' },
              { step: 3, title: 'Aprobación', desc: 'Emisión de resolución' },
              { step: 4, title: 'Registro', desc: 'Actualización en el historial' }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-unad-blue flex items-center justify-center font-bold shrink-0 shadow-lg shadow-unad-blue/50">
                  {item.step}
                </div>
                <div>
                  <h4 className="font-bold text-slate-100">{item.title}</h4>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tabs Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100"
        >
          <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-100 pb-4">
            <button 
              onClick={() => setActiveTab('externa')}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'externa' ? 'bg-unad-blue text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Externa
            </button>
            <button 
              onClick={() => setActiveTab('interna')}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'interna' ? 'bg-unad-blue text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Interna
            </button>
            <button 
              onClick={() => setActiveTab('sena')}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'sena' ? 'bg-unad-blue text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Convenio SENA
            </button>
          </div>

          <div className="min-h-[200px]">
            {activeTab === 'externa' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Homologación Externa</h3>
                <p className="text-slate-600 leading-relaxed">Aplica para estudiantes que provienen de otras Instituciones de Educación Superior (IES) reconocidas por el Ministerio de Educación Nacional.</p>
                <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 mt-4">
                  <h4 className="font-bold text-unad-blue mb-3 flex items-center gap-2"><Info size={18}/> Requisitos principales:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Certificado de notas original.</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Contenidos programáticos (Syllabus) de los cursos aprobados.</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Pago de los derechos pecuniarios correspondientes.</li>
                  </ul>
                </div>
              </motion.div>
            )}
            {activeTab === 'interna' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Homologación Interna</h3>
                <p className="text-slate-600 leading-relaxed">Aplica para estudiantes que desean cambiar de programa dentro de la UNAD o cursar un segundo programa simultáneamente.</p>
                <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100 mt-4">
                  <h4 className="font-bold text-emerald-700 mb-3 flex items-center gap-2"><Info size={18}/> Beneficios:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Proceso más ágil al contar con la información en el sistema.</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Reconocimiento automático de cursos transversales.</li>
                  </ul>
                </div>
              </motion.div>
            )}
            {activeTab === 'sena' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Convenio SENA</h3>
                <p className="text-slate-600 leading-relaxed">Los egresados del SENA (Técnicos y Tecnólogos) cuentan con beneficios especiales de homologación directa para continuar su ciclo profesional.</p>
                <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 mt-4">
                  <h4 className="font-bold text-amber-700 mb-3 flex items-center gap-2"><Info size={18}/> Importante:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Descuento especial en el valor de la matrícula.</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Tabla de equivalencias preestablecida según el programa.</li>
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
            <FileText className="text-unad-blue" /> Documentos
          </h3>
          <div className="space-y-3 flex-1">
            <button onClick={() => handleDownload('Reglamento_Estudiantil.pdf')} className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-unad-blue hover:bg-blue-50 transition-all group">
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-slate-400 group-hover:text-unad-blue" />
                <span className="text-sm font-semibold text-slate-700 group-hover:text-unad-blue">Reglamento Estudiantil</span>
              </div>
              <Download size={16} className="text-slate-300 group-hover:text-unad-blue" />
            </button>
            <button onClick={() => handleDownload('Guia_Homologaciones.pdf')} className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-unad-blue hover:bg-blue-50 transition-all group">
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-slate-400 group-hover:text-unad-blue" />
                <span className="text-sm font-semibold text-slate-700 group-hover:text-unad-blue">Guía de Homologaciones</span>
              </div>
              <Download size={16} className="text-slate-300 group-hover:text-unad-blue" />
            </button>
            <button onClick={() => handleDownload('Formatos_SENA.pdf')} className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-unad-blue hover:bg-blue-50 transition-all group">
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-slate-400 group-hover:text-unad-blue" />
                <span className="text-sm font-semibold text-slate-700 group-hover:text-unad-blue">Formatos SENA</span>
              </div>
              <Download size={16} className="text-slate-300 group-hover:text-unad-blue" />
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
