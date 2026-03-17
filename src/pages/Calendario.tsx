import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Clock, CheckCircle2, AlertCircle, Download, RefreshCw } from 'lucide-react';
import Modal from '../components/Modal';

export default function Calendario() {
  const [activePeriod, setActivePeriod] = useState('16-01');
  const [modalInfo, setModalInfo] = useState<{isOpen: boolean, title: string, content: React.ReactNode, icon?: any}>({isOpen: false, title: '', content: null});

  const periods = ['16-01', '16-02', '8-03', '16-04'];

  const events = [
    { date: '15 Feb - 28 Feb', title: 'Matrículas Ordinarias', type: 'admin', status: 'past' },
    { date: '01 Mar - 14 Mar', title: 'Evaluación Inicial (Momento 1)', type: 'academic', status: 'current' },
    { date: '15 Mar - 15 May', title: 'Evaluación Intermedia (Momento 2)', type: 'academic', status: 'upcoming' },
    { date: '16 May - 29 May', title: 'Evaluación Final (Momento 3)', type: 'academic', status: 'upcoming' },
    { date: '05 Jun', title: 'Cierre de Periodo Académico', type: 'admin', status: 'upcoming' },
  ];

  const handleAction = (action: string) => {
    setModalInfo({
      isOpen: true,
      title: action === 'download' ? 'Descargando Calendario' : 'Sincronizando',
      icon: action === 'download' ? Download : RefreshCw,
      content: (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-16 h-16 border-4 border-unad-blue border-t-transparent rounded-full animate-spin mb-6"></div>
          <p className="text-xl font-bold text-slate-900 mb-2">{action === 'download' ? 'Generando PDF...' : 'Conectando con tu calendario...'}</p>
        </div>
      )
    });
    setTimeout(() => {
      setModalInfo(prev => ({
        ...prev,
        title: '¡Éxito!',
        content: (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={32} />
            </div>
            <p className="text-xl font-bold text-slate-900 mb-2">{action === 'download' ? 'Descarga completada' : 'Sincronización exitosa'}</p>
            <button onClick={() => setModalInfo({isOpen: false, title: '', content: null})} className="px-6 py-2 bg-unad-blue text-white rounded-xl font-bold">Cerrar</button>
          </div>
        )
      }));
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full gap-6 max-w-5xl mx-auto w-full">
      <Modal 
        isOpen={modalInfo.isOpen} 
        onClose={() => setModalInfo({...modalInfo, isOpen: false})} 
        title={modalInfo.title}
        icon={modalInfo.icon}
      >
        {modalInfo.content}
      </Modal>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3 mb-2">
              <CalendarIcon className="text-unad-blue" size={32} /> Calendario Académico
            </h1>
            <p className="text-slate-500">Consulta las fechas importantes de tu periodo académico.</p>
          </div>
          
          <div className="flex flex-wrap gap-2 bg-slate-100 p-1.5 rounded-2xl">
            {periods.map(period => (
              <button 
                key={period}
                onClick={() => setActivePeriod(period)}
                className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${
                  activePeriod === period 
                    ? 'bg-white text-unad-blue shadow-md' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-slate-200"></div>

          <div className="space-y-8 relative">
            {events.map((event, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}
                className="flex gap-6 relative"
              >
                {/* Status Icon */}
                <div className="relative z-10 shrink-0 mt-1">
                  {event.status === 'past' && (
                    <div className="w-14 h-14 rounded-full bg-slate-100 border-4 border-white flex items-center justify-center text-slate-400 shadow-sm">
                      <CheckCircle2 size={24} />
                    </div>
                  )}
                  {event.status === 'current' && (
                    <div className="w-14 h-14 rounded-full bg-unad-blue border-4 border-white flex items-center justify-center text-white shadow-md shadow-unad-blue/30">
                      <Clock size={24} className="animate-pulse" />
                    </div>
                  )}
                  {event.status === 'upcoming' && (
                    <div className="w-14 h-14 rounded-full bg-white border-4 border-slate-200 flex items-center justify-center text-slate-300 shadow-sm">
                      <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                    </div>
                  )}
                </div>

                {/* Content Card */}
                <div className={`flex-1 p-6 rounded-2xl border transition-all ${
                  event.status === 'current' 
                    ? 'bg-blue-50/50 border-unad-blue shadow-md' 
                    : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-sm'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <span className={`text-sm font-bold uppercase tracking-wider ${
                      event.status === 'past' ? 'text-slate-400' :
                      event.status === 'current' ? 'text-unad-blue' : 'text-slate-500'
                    }`}>
                      {event.date}
                    </span>
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full w-fit ${
                      event.type === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                      {event.type === 'admin' ? 'Administrativo' : 'Académico'}
                    </span>
                  </div>
                  <h3 className={`text-xl font-bold ${
                    event.status === 'past' ? 'text-slate-500 line-through decoration-slate-300' : 'text-slate-900'
                  }`}>
                    {event.title}
                  </h3>
                  {event.status === 'current' && (
                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-unad-blue bg-white px-3 py-2 rounded-lg border border-blue-100 w-fit">
                      <AlertCircle size={16} /> En curso actualmente
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 pt-8 border-t border-slate-100 flex flex-wrap gap-4 justify-end">
          <button onClick={() => handleAction('download')} className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors flex items-center gap-2">
            <Download size={18} /> Descargar PDF
          </button>
          <button onClick={() => handleAction('sync')} className="px-6 py-3 bg-unad-blue hover:bg-unad-blue-dark text-white font-bold rounded-xl transition-colors flex items-center gap-2 shadow-md shadow-unad-blue/20">
            <RefreshCw size={18} /> Sincronizar con mi Calendario
          </button>
        </div>
      </motion.div>
    </div>
  );
}
