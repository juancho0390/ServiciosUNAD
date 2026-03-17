import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Shield, Calendar, Award, BookOpen, Settings, Camera, CheckCircle2, Star, Zap, Target, Save } from 'lucide-react';
import Modal from '../components/Modal';

export default function Perfil() {
  const [modalInfo, setModalInfo] = useState<{isOpen: boolean, type: 'edit' | 'settings' | null}>({isOpen: false, type: null});

  const userStats = [
    { label: 'Módulos Completados', value: '3/3', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Tests Aprobados', value: '3', icon: Award, color: 'text-unad-gold', bg: 'bg-yellow-50' },
    { label: 'Promedio General', value: '4.8', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  ];

  const badges = [
    { name: 'Explorador Novato', desc: 'Completó el primer inicio de sesión', icon: Compass, color: 'bg-blue-100 text-blue-600' },
    { name: 'Maestro de Inducción', desc: 'Aprobó todos los tests con 100%', icon: Star, color: 'bg-yellow-100 text-yellow-600' },
    { name: 'Estudiante Veloz', desc: 'Completó los módulos en tiempo récord', icon: Zap, color: 'bg-emerald-100 text-emerald-600' },
    { name: 'Visión a Futuro', desc: 'Exploró las opciones de grado', icon: Target, color: 'bg-purple-100 text-purple-600' },
  ];

  function Compass(props: any) {
    return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>;
  }

  const handleSave = () => {
    alert("Cambios guardados con éxito.");
    setModalInfo({ isOpen: false, type: null });
  };

  return (
    <div className="flex flex-col h-full gap-8">
      
      {/* Edit Profile Modal */}
      <Modal 
        isOpen={modalInfo.isOpen && modalInfo.type === 'edit'} 
        onClose={() => setModalInfo({ isOpen: false, type: null })} 
        title="Editar Perfil"
        icon={User}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Teléfono</label>
            <input type="text" defaultValue="+57 300 123 4567" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-unad-blue focus:ring-2 focus:ring-unad-blue/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Dirección Alterna</label>
            <input type="text" placeholder="Ej. Calle 123 #45-67" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-unad-blue focus:ring-2 focus:ring-unad-blue/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Acerca de mí</label>
            <textarea rows={3} placeholder="Breve descripción..." className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-unad-blue focus:ring-2 focus:ring-unad-blue/20 outline-none"></textarea>
          </div>
          <button onClick={handleSave} className="w-full py-3 bg-unad-blue hover:bg-unad-blue-dark text-white font-bold rounded-xl transition-colors mt-4 flex items-center justify-center gap-2">
            <Save size={18} /> Guardar Cambios
          </button>
        </div>
      </Modal>

      {/* Settings Modal */}
      <Modal 
        isOpen={modalInfo.isOpen && modalInfo.type === 'settings'} 
        onClose={() => setModalInfo({ isOpen: false, type: null })} 
        title="Ajustes de Cuenta"
        icon={Settings}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div>
              <h4 className="font-bold text-slate-900">Notificaciones por Correo</h4>
              <p className="text-sm text-slate-500">Recibir alertas de nuevos eventos</p>
            </div>
            <div className="w-12 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div>
              <h4 className="font-bold text-slate-900">Modo Oscuro</h4>
              <p className="text-sm text-slate-500">Apariencia de la aplicación</p>
            </div>
            <div className="w-12 h-6 bg-slate-300 rounded-full relative cursor-pointer">
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
          <button onClick={handleSave} className="w-full py-3 bg-slate-900 hover:bg-black text-white font-bold rounded-xl transition-colors mt-4">
            Aplicar Ajustes
          </button>
        </div>
      </Modal>

      {/* Header Bento */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-unad-blue/5 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
          <div className="relative group">
            <div className="w-32 h-32 rounded-[2rem] bg-gradient-to-br from-unad-blue to-unad-blue-dark p-1 shadow-xl shadow-unad-blue/20">
              <div className="w-full h-full bg-white rounded-[1.8rem] overflow-hidden">
                <img src="https://i.pravatar.cc/300?img=11" alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
            <button className="absolute -bottom-3 -right-3 w-12 h-12 bg-unad-gold text-unad-blue-dark rounded-xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <Camera size={20} className="fill-current" />
            </button>
          </div>
          
          <div className="text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 font-semibold text-sm mb-3">
              <Shield size={14} /> Estudiante Activo
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Juan Castaño</h1>
            <p className="text-lg text-slate-500 font-medium mb-6">Ingeniería de Sistemas • 8vo Semestre</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <button onClick={() => setModalInfo({ isOpen: true, type: 'edit' })} className="px-6 py-2.5 bg-unad-blue hover:bg-unad-blue-dark text-white font-semibold rounded-xl transition-colors shadow-md shadow-unad-blue/20">
                Editar Perfil
              </button>
              <button onClick={() => setModalInfo({ isOpen: true, type: 'settings' })} className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors flex items-center gap-2">
                <Settings size={18} /> Ajustes
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bento Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Personal Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <User className="text-unad-blue" /> Información Personal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3 text-slate-500 mb-1">
                  <Mail size={18} /> <span className="text-sm font-semibold uppercase tracking-wider">Correo Institucional</span>
                </div>
                <p className="text-lg font-medium text-slate-900">juan.castano@unadvirtual.edu.co</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3 text-slate-500 mb-1">
                  <Phone size={18} /> <span className="text-sm font-semibold uppercase tracking-wider">Teléfono</span>
                </div>
                <p className="text-lg font-medium text-slate-900">+57 300 123 4567</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3 text-slate-500 mb-1">
                  <MapPin size={18} /> <span className="text-sm font-semibold uppercase tracking-wider">Centro (CEAD)</span>
                </div>
                <p className="text-lg font-medium text-slate-900">CEAD José Acevedo y Gómez (Bogotá)</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3 text-slate-500 mb-1">
                  <Calendar size={18} /> <span className="text-sm font-semibold uppercase tracking-wider">Fecha de Ingreso</span>
                </div>
                <p className="text-lg font-medium text-slate-900">Febrero 2022</p>
              </div>
            </div>
          </div>

          {/* Gamification / Badges */}
          <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Award className="text-unad-gold" /> Medallas y Logros
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {badges.map((badge, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all bg-white cursor-pointer group">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${badge.color} group-hover:scale-110 transition-transform`}>
                    <badge.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-unad-blue transition-colors">{badge.name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-unad-blue-dark rounded-[2rem] p-8 shadow-2xl text-white relative overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-unad-gold/20 rounded-full filter blur-3xl"></div>
          
          <div>
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 relative z-10">
              <Award className="text-unad-gold" /> Resumen Académico
            </h2>
            <div className="space-y-4 relative z-10">
              {userStats.map((stat, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center shrink-0`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-300 font-medium">{stat.label}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 relative z-10">
            <h3 className="text-sm font-bold text-blue-300 uppercase tracking-wider mb-4">Próxima Meta</h3>
            <div className="bg-white/10 rounded-xl p-4 border border-white/10">
              <div className="flex justify-between items-end mb-2">
                <span className="font-semibold text-white">Créditos para Grado</span>
                <span className="text-unad-gold font-bold">120 / 160</span>
              </div>
              <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
                <div className="bg-unad-gold h-full rounded-full w-[75%]"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
