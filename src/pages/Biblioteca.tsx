import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, BookOpen, Database, FileText, Globe, Library, ArrowRight, Star, BookMarked, Download } from 'lucide-react';
import Modal from '../components/Modal';

export default function Biblioteca() {
  const [modalInfo, setModalInfo] = useState<{isOpen: boolean, title: string, content: React.ReactNode, icon?: any}>({isOpen: false, title: '', content: null});
  const [searchQuery, setSearchQuery] = useState('');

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setModalInfo({
      isOpen: true,
      title: 'Buscando Recursos...',
      icon: Search,
      content: (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-16 h-16 border-4 border-unad-blue border-t-transparent rounded-full animate-spin mb-6"></div>
          <p className="text-xl font-bold text-slate-900 mb-2">Consultando bases de datos</p>
          <p className="text-slate-500">Buscando "{searchQuery}" en más de 100 repositorios y revistas indexadas...</p>
        </div>
      )
    });
    setTimeout(() => {
      setModalInfo(prev => ({
        ...prev,
        title: 'Resultados de Búsqueda',
        content: (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen size={32} />
            </div>
            <p className="text-xl font-bold text-slate-900 mb-2">Se encontraron 45 resultados</p>
            <p className="text-slate-500 mb-6">Para "{searchQuery}"</p>
            <button onClick={() => setModalInfo({isOpen: false, title: '', content: null})} className="px-6 py-2 bg-unad-blue text-white rounded-xl font-bold">Ver Resultados</button>
          </div>
        )
      }));
    }, 2000);
  };

  const openExternal = (name: string) => {
    setModalInfo({
      isOpen: true,
      title: 'Redirigiendo...',
      icon: Globe,
      content: (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-16 h-16 border-4 border-unad-blue border-t-transparent rounded-full animate-spin mb-6"></div>
          <p className="text-xl font-bold text-slate-900 mb-2">Abriendo {name}</p>
          <p className="text-slate-500">Serás redirigido a la base de datos externa. Asegúrate de tener tu sesión activa.</p>
        </div>
      )
    });
  };

  const openBook = (title: string, author: string, type: string) => {
    setModalInfo({
      isOpen: true,
      title: 'Detalle del Recurso',
      icon: BookOpen,
      content: (
        <div className="space-y-6">
          <div className="flex gap-6 items-start">
            <div className="w-24 h-32 bg-slate-200 rounded-xl flex items-center justify-center shrink-0 shadow-inner">
              <BookOpen size={40} className="text-slate-400" />
            </div>
            <div>
              <span className="inline-block mb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">{type}</span>
              <h4 className="text-xl font-bold text-slate-900 mb-1">{title}</h4>
              <p className="text-slate-600 font-medium">{author}</p>
              <p className="text-sm text-slate-500 mt-3">Este recurso está disponible en texto completo a través de la base de datos eLibro.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => openExternal('Visor de PDF')} className="flex-1 py-3 bg-unad-blue hover:bg-unad-blue-dark text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
              <BookOpen size={18} /> Leer en línea
            </button>
            <button onClick={() => alert('Libro guardado en favoritos')} className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors">
              <BookMarked size={18} />
            </button>
          </div>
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
        
        {/* Hero Search Section */}
        <motion.div 
          variants={itemVariants}
          className="col-span-1 md:col-span-3 lg:col-span-4 relative rounded-[2rem] p-8 md:p-12 overflow-hidden shadow-xl shadow-unad-blue/10 bg-gradient-to-br from-unad-blue to-unad-blue-dark text-white flex flex-col justify-center items-center text-center"
        >
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-unad-gold/10 rounded-full mix-blend-overlay filter blur-[80px] translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-400/20 rounded-full mix-blend-overlay filter blur-[60px] -translate-x-1/3 translate-y-1/3"></div>
          
          <div className="relative z-10 max-w-3xl w-full">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-unad-gold font-bold text-sm mb-6">
              <Library size={18} />
              e-Biblioteca UNAD
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
              Explora el conocimiento <span className="text-transparent bg-clip-text bg-gradient-to-r from-unad-gold to-yellow-200">sin límites</span>
            </h1>
            
            <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-unad-blue transition-colors z-10" size={24} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar libros, artículos, revistas, autores..." 
                className="w-full pl-14 pr-32 py-4 bg-white/95 backdrop-blur-sm border-2 border-transparent focus:border-unad-gold focus:ring-4 focus:ring-unad-gold/20 rounded-2xl transition-all outline-none text-slate-800 text-lg shadow-2xl" 
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-unad-blue hover:bg-unad-blue-dark text-white px-6 py-2 rounded-xl font-bold transition-colors shadow-md">
                Buscar
              </button>
            </form>
            <p className="text-blue-200 text-sm mt-4 font-medium">Búsqueda integrada en más de 100 bases de datos y repositorios.</p>
          </div>
        </motion.div>

        {/* Main Resources Grid */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-2 lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col">
          <h3 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
            <Database className="text-unad-blue" size={28} /> Bases de Datos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {[
              { name: 'EBSCOhost', desc: 'Multidisciplinar', color: 'bg-blue-50 text-blue-600 border-blue-100' },
              { name: 'ScienceDirect', desc: 'Ciencias e Ingeniería', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
              { name: 'ProQuest', desc: 'Tesis y Revistas', color: 'bg-purple-50 text-purple-600 border-purple-100' },
              { name: 'Scopus', desc: 'Referencias Bibliográficas', color: 'bg-amber-50 text-amber-600 border-amber-100' },
            ].map((db, idx) => (
              <button key={idx} onClick={() => openExternal(db.name)} className={`p-5 rounded-2xl border hover:shadow-md transition-all group text-left ${db.color}`}>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg">{db.name}</h4>
                  <Globe size={18} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-sm opacity-80 font-medium">{db.desc}</p>
              </button>
            ))}
          </div>
          <button onClick={() => openExternal('Catálogo de Bases de Datos')} className="mt-6 w-full py-3 bg-slate-50 hover:bg-slate-100 text-unad-blue font-bold rounded-xl transition-colors border border-slate-200 flex items-center justify-center gap-2">
            Ver todas las bases de datos <ArrowRight size={18} />
          </button>
        </motion.div>

        {/* Institutional Repository */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-1 lg:col-span-1 bg-slate-900 rounded-[2rem] p-8 shadow-2xl text-white relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 w-48 h-48 bg-unad-gold/20 rounded-full filter blur-3xl"></div>
          <div className="relative z-10 flex-1 flex flex-col">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm border border-white/20">
              <BookMarked size={28} className="text-unad-gold" />
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-3">Repositorio Institucional</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1">
              Accede a la producción intelectual, académica y científica de la comunidad Unadista. Trabajos de grado, artículos y recursos educativos.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2 text-sm text-slate-200"><div className="w-1.5 h-1.5 rounded-full bg-unad-gold"></div> Trabajos de Grado</li>
              <li className="flex items-center gap-2 text-sm text-slate-200"><div className="w-1.5 h-1.5 rounded-full bg-unad-gold"></div> Artículos Científicos</li>
              <li className="flex items-center gap-2 text-sm text-slate-200"><div className="w-1.5 h-1.5 rounded-full bg-unad-gold"></div> Recursos Educativos (OVI)</li>
            </ul>
            <button onClick={() => openExternal('Repositorio Institucional')} className="w-full py-3 bg-unad-gold hover:bg-yellow-500 text-slate-900 font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
              Ingresar al Repositorio <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Recommended Books */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-3 lg:col-span-1 bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col">
          <h3 className="text-xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
            <Star className="text-amber-500 fill-amber-500" size={24} /> Recomendados
          </h3>
          <div className="space-y-4 flex-1 overflow-y-auto hide-scrollbar">
            {[
              { title: 'Metodología de la Investigación', author: 'Roberto Hernández Sampieri', type: 'Libro Electrónico' },
              { title: 'Ingeniería de Software', author: 'Ian Sommerville', type: 'Libro Electrónico' },
              { title: 'Cálculo de una variable', author: 'James Stewart', type: 'Libro Electrónico' },
            ].map((book, idx) => (
              <div key={idx} onClick={() => openBook(book.title, book.author, book.type)} className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors group cursor-pointer text-left">
                <div className="w-12 h-16 bg-slate-200 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-unad-blue/10 transition-colors">
                  <BookOpen size={20} className="text-slate-400 group-hover:text-unad-blue" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm line-clamp-2">{book.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{book.author}</p>
                  <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">{book.type}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}
