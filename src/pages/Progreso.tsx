import React from 'react';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, Award, BookOpen, CheckCircle2, Clock, Target } from 'lucide-react';

export default function Progreso() {
  const modulesProgress = [
    { name: 'Homologaciones', progress: 100, status: 'Completado', color: 'bg-blue-500' },
    { name: 'Opciones de Grado', progress: 100, status: 'Completado', color: 'bg-emerald-500' },
    { name: 'Componente Práctico', progress: 100, status: 'Completado', color: 'bg-amber-500' },
  ];

  return (
    <div className="flex flex-col h-full gap-8">
      {/* Header Bento */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="flex items-center gap-6 mb-4 relative z-10">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-700 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <BarChart3 size={32} strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Mi Progreso</h1>
            <p className="text-lg text-slate-500 font-medium mt-1">Sigue tu avance en los módulos de inducción</p>
          </div>
        </div>
      </motion.div>

      {/* Bento Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Main Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-unad-blue rounded-[2rem] p-8 shadow-2xl text-white relative overflow-hidden flex flex-col justify-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-unad-gold/20 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 text-unad-gold font-bold uppercase tracking-wider text-sm mb-4">
              <TrendingUp size={18} /> Rendimiento Global
            </div>
            <div className="flex items-end gap-4 mb-6">
              <span className="text-7xl font-extrabold tracking-tighter">100%</span>
              <span className="text-2xl text-blue-200 font-medium pb-2">Completado</span>
            </div>
            <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden shadow-inner">
              <motion.div 
                initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.5, ease: "easeOut" }}
                className="bg-unad-gold h-full rounded-full"
              ></motion.div>
            </div>
            <p className="text-blue-100 mt-4 font-medium">¡Excelente trabajo! Has finalizado todos los módulos requeridos.</p>
          </div>
        </motion.div>

        {/* Small Stat Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col justify-center items-center text-center"
        >
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-4">
            <Award size={32} />
          </div>
          <h3 className="text-4xl font-extrabold text-slate-900 mb-2">3/3</h3>
          <p className="text-slate-500 font-medium">Tests Aprobados</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col justify-center items-center text-center"
        >
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-4">
            <Clock size={32} />
          </div>
          <h3 className="text-4xl font-extrabold text-slate-900 mb-2">12h</h3>
          <p className="text-slate-500 font-medium">Tiempo Invertido</p>
        </motion.div>

        {/* Detailed Progress */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-4 bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
            <Target className="text-unad-blue" /> Desglose por Módulo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {modulesProgress.map((mod, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-slate-900">{mod.name}</h3>
                  <CheckCircle2 size={24} className="text-emerald-500" />
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-3">
                  <motion.div 
                    initial={{ width: 0 }} animate={{ width: `${mod.progress}%` }} transition={{ duration: 1, delay: 0.5 + (idx * 0.2) }}
                    className={`${mod.color} h-full rounded-full`}
                  ></motion.div>
                </div>
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-500">{mod.status}</span>
                  <span className="text-slate-900">{mod.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
