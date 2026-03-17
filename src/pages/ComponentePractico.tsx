import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Briefcase, CheckCircle2, FileText, Download, PlayCircle, Info, MapPin, Lightbulb, ArrowRight } from 'lucide-react';
import Modal from '../components/Modal';

export default function ComponentePractico() {
  const [activeTab, setActiveTab] = useState('definicion');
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
        title="Conoce los Laboratorios UNAD"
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
        className="bg-amber-500 rounded-[2rem] p-8 md:p-12 shadow-xl shadow-amber-500/20 relative overflow-hidden text-slate-900 flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/30 backdrop-blur-md border border-white/40 text-amber-900 font-bold text-sm mb-6">
            <Briefcase size={16} /> Ruta de Inducción
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900">Componente Práctico</h1>
          <p className="text-lg text-amber-900/80 font-medium leading-relaxed">
            Estrategia de aprendizaje que permite la aplicación de conocimientos en contextos reales o simulados, desarrollando competencias específicas de tu programa académico.
          </p>
        </div>
        <div className="relative z-10 shrink-0">
          <Link to="/test-componente-practico" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all shadow-xl hover:scale-105">
            Realizar Test <ArrowRight size={20} />
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Tabs Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100"
        >
          <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-100 pb-4">
            <button 
              onClick={() => setActiveTab('definicion')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'definicion' ? 'bg-amber-500 text-slate-900 shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Info size={16} /> Definición
            </button>
            <button 
              onClick={() => setActiveTab('escenarios')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'escenarios' ? 'bg-amber-500 text-slate-900 shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <MapPin size={16} /> Escenarios
            </button>
            <button 
              onClick={() => setActiveTab('practicas')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'practicas' ? 'bg-amber-500 text-slate-900 shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Briefcase size={16} /> Prácticas Profesionales
            </button>
          </div>

          <div className="min-h-[250px]">
            {activeTab === 'definicion' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">¿Qué es el Componente Práctico?</h3>
                <p className="text-slate-600 leading-relaxed">Es parte fundamental de la formación integral en la UNAD. Busca que el estudiante contraste la teoría con la práctica, desarrolle habilidades procedimentales y se enfrente a situaciones del mundo real o simuladas.</p>
                <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 mt-4">
                  <h4 className="font-bold text-amber-800 mb-3 flex items-center gap-2"><Lightbulb size={18}/> Modalidades:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" /> <strong>In situ:</strong> Prácticas presenciales en laboratorios o instituciones en convenio.</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" /> <strong>Simulada:</strong> Uso de software especializado y laboratorios remotos.</li>
                    <li className="flex items-start gap-2 text-slate-700 text-sm"><CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" /> <strong>Virtual:</strong> Actividades prácticas desarrolladas directamente en el campus virtual.</li>
                  </ul>
                </div>
              </motion.div>
            )}
            {activeTab === 'escenarios' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Escenarios de Práctica</h3>
                <p className="text-slate-600 leading-relaxed">La UNAD cuenta con una amplia red de escenarios para garantizar el desarrollo del componente práctico en todo el país.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <h4 className="font-bold text-blue-800 mb-1">Laboratorios Físicos</h4>
                    <p className="text-xs text-slate-600">Ubicados en los CEAD a nivel nacional, equipados para ciencias básicas, ingeniería y salud.</p>
                  </div>
                  <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                    <h4 className="font-bold text-emerald-800 mb-1">Instituciones en Convenio</h4>
                    <p className="text-xs text-slate-600">Hospitales, colegios, empresas y organizaciones gubernamentales aliadas.</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                    <h4 className="font-bold text-purple-800 mb-1">Laboratorios Remotos</h4>
                    <p className="text-xs text-slate-600">Equipos reales controlados a distancia a través de internet 24/7.</p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                    <h4 className="font-bold text-orange-800 mb-1">Simuladores Virtuales</h4>
                    <p className="text-xs text-slate-600">Software especializado para recrear entornos y procesos complejos.</p>
                  </div>
                </div>
              </motion.div>
            )}
            {activeTab === 'practicas' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Prácticas Profesionales / Pedagógicas</h3>
                <p className="text-slate-600 leading-relaxed">Son cursos específicos en la malla curricular (especialmente en licenciaturas y programas de salud) que requieren inmersión total en un escenario real.</p>
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 mt-4">
                  <h4 className="font-bold text-slate-800 mb-3">Proceso de inscripción:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold shrink-0">1</div>
                      <span className="text-slate-700 text-sm">Verificar cumplimiento de prerrequisitos en la malla curricular.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold shrink-0">2</div>
                      <span className="text-slate-700 text-sm">Inscribirse en el Seminario Pre-Práctica (semestre anterior).</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold shrink-0">3</div>
                      <span className="text-slate-700 text-sm">Asignación de escenario y legalización de ARL.</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Video / Info Widget */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="bg-slate-900 rounded-[2rem] p-6 shadow-2xl text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full filter blur-2xl"></div>
            <h3 className="text-lg font-bold mb-4 relative z-10 flex items-center gap-2">
              <PlayCircle className="text-amber-400" /> Conoce los Laboratorios
            </h3>
            <div className="aspect-video bg-black rounded-xl overflow-hidden relative group shadow-lg z-10 cursor-pointer" onClick={() => setIsVideoModalOpen(true)}>
              <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Laboratorio" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-12 h-12 bg-amber-500 text-slate-900 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300">
                  <PlayCircle size={24} className="fill-current" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Downloads */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
            className="bg-white rounded-[2rem] p-6 shadow-xl shadow-slate-200/40 border border-slate-100 flex-1 flex flex-col"
          >
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <FileText className="text-amber-500" /> Documentos
            </h3>
            <div className="space-y-3 flex-1">
              <button onClick={() => handleDownload('Lineamientos_Componente_Practico.pdf')} className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-amber-400 hover:bg-amber-50 transition-all group">
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-slate-400 group-hover:text-amber-600" />
                  <span className="text-xs font-semibold text-slate-700 group-hover:text-amber-700 text-left">Lineamientos C. Práctico</span>
                </div>
                <Download size={14} className="text-slate-300 group-hover:text-amber-600 shrink-0" />
              </button>
              <button onClick={() => handleDownload('Directorio_Escenarios.pdf')} className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-amber-400 hover:bg-amber-50 transition-all group">
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-slate-400 group-hover:text-amber-600" />
                  <span className="text-xs font-semibold text-slate-700 group-hover:text-amber-700 text-left">Directorio de Escenarios</span>
                </div>
                <Download size={14} className="text-slate-300 group-hover:text-amber-600 shrink-0" />
              </button>
              <button onClick={() => handleDownload('Instructivo_ARL.pdf')} className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-amber-400 hover:bg-amber-50 transition-all group">
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-slate-400 group-hover:text-amber-600" />
                  <span className="text-xs font-semibold text-slate-700 group-hover:text-amber-700 text-left">Instructivo Afiliación ARL</span>
                </div>
                <Download size={14} className="text-slate-300 group-hover:text-amber-600 shrink-0" />
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
