import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, GraduationCap, Briefcase, Home, LogOut, Menu, ChevronRight, BarChart3, UserCircle, HelpCircle, Library, HeartPulse, CalendarDays, FileSignature, Search, Bell, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  if (location.pathname === '/') {
    return <Outlet />;
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setSearchQuery('');
      alert(`Resultados de búsqueda para: "${searchQuery}"\n(Simulación de búsqueda global)`);
    }, 800);
  };

  const menuGroups = [
    {
      title: 'Principal',
      items: [
        { path: '/temario', icon: Home, label: 'Inicio', desc: 'Panel principal' },
        { path: '/progreso', icon: BarChart3, label: 'Mi Progreso', desc: 'Métricas y logros' },
        { path: '/calendario', icon: CalendarDays, label: 'Calendario', desc: 'Fechas académicas' },
      ]
    },
    {
      title: 'Ruta de Inducción',
      items: [
        { path: '/homologaciones', icon: BookOpen, label: 'Homologaciones', desc: 'Reconocimiento de estudios' },
        { path: '/opcion-grado', icon: GraduationCap, label: 'Opciones de Grado', desc: 'Alternativas de titulación' },
        { path: '/componente-practico', icon: Briefcase, label: 'Componente Práctico', desc: 'Escenarios aplicados' },
      ]
    },
    {
      title: 'Servicios Universitarios',
      items: [
        { path: '/biblioteca', icon: Library, label: 'Biblioteca Virtual', desc: 'Recursos y bases de datos' },
        { path: '/bienestar', icon: HeartPulse, label: 'Bienestar Integral', desc: 'Salud, cultura y deporte' },
        { path: '/tramites', icon: FileSignature, label: 'Trámites (FUS)', desc: 'Solicitudes y certificados' },
      ]
    }
  ];

  const bottomNavItems = [
    { path: '/perfil', icon: UserCircle, label: 'Mi Perfil' },
    { path: '/ayuda', icon: HelpCircle, label: 'Soporte y Ayuda' },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-unad-blue text-white overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-unad-blue-dark rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-unad-gold/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>

      <div className="p-8 border-b border-white/10 relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-extrabold flex items-center gap-3 tracking-tight"
        >
          <div className="w-12 h-12 bg-unad-gold rounded-xl flex items-center justify-center text-unad-blue shadow-lg shadow-unad-gold/20">
            <BookOpen size={26} strokeWidth={2.5} />
          </div>
          <div>
            UNAD<br/>
            <span className="text-unad-gold font-light text-lg tracking-widest uppercase">Portal</span>
          </div>
        </motion.h1>
      </div>

      <nav className="flex-1 p-4 space-y-6 overflow-y-auto relative z-10 mt-2 hide-scrollbar">
        {menuGroups.map((group, groupIdx) => (
          <div key={groupIdx}>
            <h3 className="px-4 text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">{group.title}</h3>
            <div className="space-y-1">
              {group.items.map((item, idx) => {
                const active = location.pathname.includes(item.path);
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (groupIdx * 0.1) + (idx * 0.05) }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`group flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 relative overflow-hidden ${
                        active 
                          ? 'bg-unad-blue-dark shadow-inner' 
                          : 'hover:bg-white/5'
                      }`}
                    >
                      {active && (
                        <motion.div layoutId="activeNav" className="absolute left-0 top-0 bottom-0 w-1.5 bg-unad-gold rounded-r-full" />
                      )}
                      <div className="flex items-center gap-4 relative z-10">
                        <div className={`p-2 rounded-xl transition-colors ${active ? 'bg-unad-gold/20 text-unad-gold' : 'bg-white/5 text-slate-300 group-hover:bg-white/10 group-hover:text-white'}`}>
                          <item.icon size={20} strokeWidth={active ? 2.5 : 2} />
                        </div>
                        <div>
                          <div className={`font-semibold text-sm ${active ? 'text-white' : 'text-slate-200 group-hover:text-white'}`}>
                            {item.label}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10 relative z-10 space-y-2 bg-unad-blue-dark/50">
        {bottomNavItems.map((item) => {
          const active = location.pathname.includes(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                active ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          );
        })}
        <button 
          onClick={() => navigate('/')} 
          className="flex items-center justify-center gap-3 px-4 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-300 hover:text-red-400 rounded-xl w-full transition-all duration-300 font-medium group mt-2 text-sm"
        >
          <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex selection:bg-unad-gold selection:text-unad-blue">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-20 bg-unad-blue text-white z-50 flex items-center justify-between px-6 shadow-lg">
        <h1 className="text-xl font-bold flex items-center gap-3">
          <div className="w-10 h-10 bg-unad-gold rounded-lg flex items-center justify-center text-unad-blue">
            <BookOpen size={20} strokeWidth={2.5} />
          </div>
          UNAD Portal
        </h1>
        <div className="flex items-center gap-4">
          <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 text-white hover:bg-white/10 rounded-lg transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors">
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Desktop Topbar */}
      <header className="hidden md:flex fixed top-0 right-0 left-80 h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 z-20 items-center justify-between px-8 shadow-sm">
        <div className="flex items-center gap-4 flex-1">
          <form onSubmit={handleSearch} className="relative w-full max-w-md group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-unad-blue transition-colors" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar módulos, trámites, recursos..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-transparent focus:bg-white focus:border-unad-blue focus:ring-2 focus:ring-unad-blue/20 rounded-xl transition-all outline-none text-slate-700" 
            />
            {isSearching && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-unad-blue border-t-transparent rounded-full animate-spin"></div>
            )}
          </form>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-slate-400 hover:text-unad-blue transition-colors bg-slate-100 hover:bg-blue-50 rounded-full"
            >
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            {/* Notifications Dropdown */}
            <AnimatePresence>
              {showNotifications && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-full mt-4 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h4 className="font-bold text-slate-900">Notificaciones</h4>
                    <span className="text-xs font-bold bg-unad-blue text-white px-2 py-1 rounded-full">2 Nuevas</span>
                  </div>
                  <div className="max-h-[300px] overflow-y-auto">
                    <div className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                          <CheckCircle2 size={16} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">Actividades Pendientes</p>
                          <p className="text-xs text-slate-500 mt-1">Tienes 2 actividades de inducción por completar esta semana.</p>
                          <p className="text-[10px] text-slate-400 mt-2 font-medium">Hace 2 horas</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 hover:bg-slate-50 transition-colors cursor-pointer">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                          <BookOpen size={16} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">Bienvenido al Portal</p>
                          <p className="text-xs text-slate-500 mt-1">Explora las nuevas funcionalidades del sistema de inducción.</p>
                          <p className="text-[10px] text-slate-400 mt-2 font-medium">Hace 1 día</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 border-t border-slate-100 text-center">
                    <button onClick={() => setShowNotifications(false)} className="text-sm font-bold text-unad-blue hover:text-unad-blue-dark transition-colors">
                      Marcar todas como leídas
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="w-px h-8 bg-slate-200"></div>
          <Link to="/perfil" className="flex items-center gap-3 group">
            <div className="text-right hidden lg:block">
              <p className="text-sm font-bold text-slate-900 group-hover:text-unad-blue transition-colors">Juan Castaño</p>
              <p className="text-xs text-slate-500">Ingeniería de Sistemas</p>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-slate-200 group-hover:border-unad-blue transition-colors overflow-hidden">
              <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-full h-full object-cover" />
            </div>
          </Link>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.aside 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="fixed inset-y-0 left-0 w-[85vw] max-w-sm bg-unad-blue shadow-2xl z-50 flex flex-col md:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="w-80 hidden md:flex flex-col fixed inset-y-0 left-0 z-30 shadow-2xl">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-80 pt-24 md:pt-28 relative min-h-screen flex flex-col">
        {/* Global decorative background */}
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-unad-blue/5 to-transparent pointer-events-none -z-10"></div>
        
        <div className="w-full max-w-[1600px] mx-auto p-4 sm:p-6 md:p-8 lg:p-10 flex-1 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
