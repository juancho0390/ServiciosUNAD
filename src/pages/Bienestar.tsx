import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HeartPulse, Palette, Dumbbell, Stethoscope, Lightbulb, Users, Leaf, Calendar, ArrowRight, PlayCircle } from 'lucide-react';
import Modal from '../components/Modal';

export default function Bienestar() {
  const [modalInfo, setModalInfo] = useState<{isOpen: boolean, title: string, content: React.ReactNode, icon?: any}>({isOpen: false, title: '', content: null});
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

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

  const openLine = (title: string, desc: string, icon: any) => {
    setModalInfo({
      isOpen: true,
      title: title,
      icon: icon,
      content: (
        <div className="space-y-4">
          <p className="text-slate-700 leading-relaxed">{desc}</p>
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mt-4">
            <h4 className="font-bold text-unad-blue mb-2">Actividades Disponibles:</h4>
            <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
              <li>Talleres virtuales sincrónicos</li>
              <li>Asesorías personalizadas</li>
              <li>Eventos presenciales en CEADs</li>
            </ul>
          </div>
          <button onClick={() => setModalInfo({isOpen: false, title: '', content: null})} className="w-full py-3 bg-unad-blue hover:bg-unad-blue-dark text-white font-bold rounded-xl transition-colors mt-4">
            Inscribirse en actividades
          </button>
        </div>
      )
    });
  };

  const lines = [
    { title: 'Arte y Cultura', icon: Palette, color: 'bg-purple-50 text-purple-600 border-purple-100', desc: 'Desarrolla tus talentos artísticos y participa en eventos culturales.' },
    { title: 'Deporte y Recreación', icon: Dumbbell, color: 'bg-orange-50 text-orange-600 border-orange-100', desc: 'Torneos, pausas activas y fomento de la actividad física.' },
    { title: 'Promoción de la Salud', icon: Stethoscope, color: 'bg-emerald-50 text-emerald-600 border-emerald-100', desc: 'Acompañamiento psicológico, prevención y promoción de hábitos saludables.' },
    { title: 'Emprendimiento', icon: Lightbulb, color: 'bg-amber-50 text-amber-600 border-amber-100', desc: 'Apoyo a ideas de negocio y fortalecimiento empresarial.' },
    { title: 'Egresados', icon: Users, color: 'bg-blue-50 text-blue-600 border-blue-100', desc: 'Red de graduados, bolsa de empleo y formación continua.' },
    { title: 'Medio Ambiente', icon: Leaf, color: 'bg-teal-50 text-teal-600 border-teal-100', desc: 'Campañas ecológicas y sostenibilidad institucional.' },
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

      <Modal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        title="Transmisión en Vivo: Torneo E-Sports"
        icon={PlayCircle}
        maxWidth="max-w-4xl"
      >
        <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
            title="Transmisión en Vivo" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
      </Modal>

      <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(160px,auto)]">
        
        {/* Hero Section */}
        <motion.div 
          variants={itemVariants}
          className="col-span-1 md:col-span-3 lg:col-span-4 relative rounded-[2rem] p-8 md:p-12 overflow-hidden shadow-xl shadow-orange-500/10 bg-gradient-to-br from-orange-500 to-red-600 text-white flex flex-col justify-center items-center text-center"
        >
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-yellow-400/20 rounded-full mix-blend-overlay filter blur-[80px] translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-400/20 rounded-full mix-blend-overlay filter blur-[60px] -translate-x-1/3 translate-y-1/3"></div>
          
          <div className="relative z-10 max-w-3xl w-full">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-sm mb-6 shadow-lg">
              <HeartPulse size={18} className="animate-pulse" />
              Bienestar Integral Unadista
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
              Tu bienestar es el <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-white">corazón</span> de nuestra universidad
            </h1>
            <p className="text-orange-100 text-lg mb-8 font-medium max-w-2xl mx-auto">
              Descubre todas las líneas de acción diseñadas para tu desarrollo personal, físico, emocional y cultural.
            </p>
            <button onClick={() => openLine('Programación General', 'Conoce todas las actividades programadas para este mes.', Calendar)} className="bg-white text-orange-600 px-8 py-3 rounded-xl font-bold transition-all hover:scale-105 shadow-xl flex items-center gap-2 mx-auto">
              <Calendar size={20} /> Conocer Programación
            </button>
          </div>
        </motion.div>

        {/* Lines of Action */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-2 lg:col-span-3 bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col">
          <h3 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
            <HeartPulse className="text-orange-500" size={28} /> Líneas de Acción
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
            {lines.map((line, idx) => (
              <button key={idx} onClick={() => openLine(line.title, line.desc, line.icon)} className={`p-6 rounded-2xl border hover:shadow-lg transition-all group text-left ${line.color} cursor-pointer`}>
                <div className="w-12 h-12 rounded-xl bg-white/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                  <line.icon size={24} />
                </div>
                <h4 className="font-bold text-lg mb-2">{line.title}</h4>
                <p className="text-sm opacity-80 font-medium leading-relaxed">{line.desc}</p>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Featured Event */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-1 lg:col-span-1 bg-slate-900 rounded-[2rem] p-8 shadow-2xl text-white relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/20 rounded-full filter blur-3xl"></div>
          <div className="relative z-10 flex-1 flex flex-col">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 font-bold text-xs mb-6 w-fit border border-red-500/30">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div> EN VIVO
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-3">Torneo E-Sports UNAD 2026</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1">
              Acompaña a nuestros equipos representativos en la gran final nacional de Valorant y League of Legends.
            </p>
            <div className="bg-white/10 rounded-xl p-4 mb-6 backdrop-blur-sm border border-white/10">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Transmisión</p>
              <p className="font-bold text-white flex items-center gap-2"><PlayCircle size={16} className="text-orange-400" /> Canal Oficial UNAD</p>
            </div>
            <button onClick={() => setIsVideoModalOpen(true)} className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
              Ver Transmisión <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}
