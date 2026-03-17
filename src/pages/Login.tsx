import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, Lock, User, ArrowRight, GraduationCap } from 'lucide-react';

export default function Login() {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const verificarUsuario = (e: React.FormEvent) => {
    e.preventDefault();
    if (user === 'Admin' && pass === 'Admin') {
      navigate('/temario');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex bg-white selection:bg-unad-gold selection:text-unad-blue">
      {/* Left Side - Visual/Branding */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-unad-blue"
      >
        <div className="absolute inset-0 bg-unad-blue mix-blend-multiply z-10 opacity-80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-unad-blue-dark via-unad-blue/80 to-transparent z-20"></div>
        <img 
          src="https://picsum.photos/seed/unadcampus/1080/1920" 
          className="absolute inset-0 w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-10000" 
          alt="Campus UNAD" 
        />
        
        {/* Decorative Circles */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-unad-gold rounded-full mix-blend-overlay filter blur-[100px] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-400 rounded-full mix-blend-overlay filter blur-[100px] opacity-30"></div>

        <div className="relative z-30 flex flex-col justify-end p-20 text-white h-full w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="w-20 h-20 bg-unad-gold rounded-3xl flex items-center justify-center text-unad-blue mb-10 shadow-2xl shadow-unad-gold/20 transform -rotate-6">
              <GraduationCap size={44} strokeWidth={2} />
            </div>
            <h1 className="text-5xl xl:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
              Sistema de <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-unad-gold to-yellow-200">
                Procesos Académicos
              </span>
            </h1>
            <p className="text-xl text-blue-100 max-w-lg font-light leading-relaxed border-l-4 border-unad-gold pl-6">
              Universidad Nacional Abierta y a Distancia. Educación para todos, en cualquier lugar y en cualquier momento.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative">
        {/* Mobile background elements */}
        <div className="lg:hidden absolute inset-0 bg-slate-50 z-0">
          <div className="absolute top-0 left-0 w-full h-64 bg-unad-blue rounded-b-[100px]"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="w-full max-w-md relative z-10"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-10">
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-unad-blue shadow-xl shadow-unad-blue/10">
              <BookOpen size={40} strokeWidth={2.5} />
            </div>
          </div>

          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">¡Bienvenido!</h2>
            <p className="text-lg text-slate-500">Ingresa tus credenciales para continuar.</p>
          </div>

          <form onSubmit={verificarUsuario} className="space-y-6">
            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Usuario</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <User size={20} className="text-slate-400 group-focus-within:text-unad-blue transition-colors" />
                </div>
                <input 
                  type="text" 
                  placeholder="Ej: Admin" 
                  value={user}
                  onChange={(e) => { setUser(e.target.value); setError(false); }}
                  className={`w-full pl-14 pr-6 py-4 bg-slate-50 border-2 ${error ? 'border-red-300 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-unad-blue hover:border-slate-300'} rounded-2xl text-slate-900 text-lg focus:outline-none focus:ring-4 focus:ring-unad-blue/10 transition-all`}
                />
              </div>
            </motion.div>

            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide">Contraseña</label>
                <button type="button" onClick={() => alert('Redirigiendo a recuperación de contraseña...')} className="text-sm font-semibold text-unad-blue hover:text-unad-gold transition-colors">¿Olvidaste tu contraseña?</button>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Lock size={20} className="text-slate-400 group-focus-within:text-unad-blue transition-colors" />
                </div>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={pass}
                  onChange={(e) => { setPass(e.target.value); setError(false); }}
                  className={`w-full pl-14 pr-6 py-4 bg-slate-50 border-2 ${error ? 'border-red-300 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-unad-blue hover:border-slate-300'} rounded-2xl text-slate-900 text-lg focus:outline-none focus:ring-4 focus:ring-unad-blue/10 transition-all`}
                />
              </div>
            </motion.div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-semibold border border-red-100 flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
                Credenciales incorrectas. Usa Admin / Admin
              </motion.div>
            )}

            <div className="pt-4 space-y-4">
              <motion.button 
                whileHover={{ scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0, 72, 132, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full bg-unad-blue text-white font-bold text-lg py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Ingresar al Portal
                  <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                </span>
                {/* Hover effect background */}
                <div className="absolute inset-0 bg-gradient-to-r from-unad-blue-dark to-unad-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button" 
                onClick={() => navigate('/temario')}
                className="w-full bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 font-bold text-lg py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-3 group"
              >
                <span>Entrar como invitado</span>
              </motion.button>
            </div>
          </form>

          <div className="mt-12 text-center">
            <p className="text-slate-500 font-medium">
              ¿Eres nuevo en la UNAD? <button type="button" onClick={() => alert('Redirigiendo a registro...')} className="text-unad-blue font-bold hover:text-unad-gold transition-colors ml-1">Regístrate aquí</button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
