import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, ArrowLeft, Trophy } from 'lucide-react';

export default function TestComponentePractico() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      text: '¿Cuál es el objetivo principal de los componentes prácticos en la UNAD?',
      options: [
        'Cumplir con un requisito de grado.',
        'Complementar la formación teórica y fomentar el aprendizaje aplicado.',
        'Reemplazar las clases teóricas.',
        'Evaluar el desempeño de los docentes.'
      ],
      correct: 1
    },
    {
      text: '¿Qué tipo de práctica permite aplicar conocimientos en un entorno laboral real?',
      options: [
        'Prácticas Académicas',
        'Laboratorios Virtuales',
        'Prácticas Profesionales',
        'Investigación Aplicada'
      ],
      correct: 2
    },
    {
      text: '¿Qué herramienta tecnológica facilita el acceso a recursos prácticos a distancia?',
      options: [
        'Foros de discusión',
        'Laboratorios Virtuales y Simuladores',
        'Bibliotecas físicas',
        'Aulas de clase'
      ],
      correct: 1
    },
    {
      text: '¿Cuál de los siguientes es un requisito general para aplicar a escenarios prácticos?',
      options: [
        'Tener un promedio de 5.0',
        'Haber aprobado los prerrequisitos académicos establecidos',
        'Ser estudiante de último semestre',
        'Haber realizado una pasantía previa'
      ],
      correct: 1
    }
  ];

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 400);
    } else {
      setTimeout(() => setShowResults(true), 400);
    }
  };

  const score = answers.reduce((acc, curr, idx) => acc + (curr === questions[idx].correct ? 1 : 0), 0);
  const passed = score >= 3;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link to="/componente-practico" className="inline-flex items-center gap-2 text-slate-500 hover:text-amber-600 transition-colors font-bold text-lg">
          <ArrowLeft size={24} /> Volver al módulo
        </Link>
        <div className="text-sm font-bold text-slate-900 bg-amber-400 px-4 py-2 rounded-full shadow-md">
          Test de Componente Práctico
        </div>
      </div>

      {!showResults ? (
        <motion.div 
          key="question"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] p-10 md:p-16 shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="mb-12 relative z-10">
            <div className="flex justify-between items-end mb-4">
              <span className="text-lg font-extrabold text-amber-600 uppercase tracking-widest">Pregunta {currentQuestion + 1} de {questions.length}</span>
            </div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden shadow-inner">
              <div 
                className="bg-gradient-to-r from-amber-400 to-amber-500 h-full transition-all duration-700 ease-out"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-10 leading-tight relative z-10">
            {questions[currentQuestion].text}
          </h2>

          <div className="space-y-4 relative z-10">
            {questions[currentQuestion].options.map((opt, idx) => (
              <motion.button
                whileHover={{ scale: 1.01, x: 5 }}
                whileTap={{ scale: 0.99 }}
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 ${
                  answers[currentQuestion] === idx 
                    ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-md' 
                    : 'border-slate-200 hover:border-amber-400 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-6">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                    answers[currentQuestion] === idx ? 'border-amber-500 bg-white' : 'border-slate-300'
                  }`}>
                    {answers[currentQuestion] === idx && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-4 h-4 rounded-full bg-amber-500"></motion.div>}
                  </div>
                  <span className="text-xl font-medium">{opt}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div 
          key="results"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="bg-white rounded-[2.5rem] p-10 md:p-16 shadow-2xl shadow-slate-200/50 border border-slate-100 text-center relative overflow-hidden"
        >
          <div className={`absolute top-0 left-0 w-full h-4 ${passed ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
          
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full mb-8 shadow-2xl" style={{ backgroundColor: passed ? '#10b981' : '#ef4444' }}>
            {passed ? <Trophy size={64} className="text-white" /> : <XCircle size={64} className="text-white" />}
          </div>
          
          <h2 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            {passed ? '¡Felicitaciones!' : 'Sigue intentando'}
          </h2>
          <p className="text-slate-500 text-2xl mb-12 font-medium">
            Obtuviste <span className={`font-bold ${passed ? 'text-emerald-600' : 'text-red-600'}`}>{score}</span> de <span className="font-bold text-slate-900">{questions.length}</span> respuestas correctas.
          </p>

          <div className="space-y-6 text-left mb-12">
            {questions.map((q, i) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                key={i} 
                className={`p-6 rounded-2xl border-2 ${answers[i] === q.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}
              >
                <p className="font-bold text-slate-900 mb-3 text-lg">{i + 1}. {q.text}</p>
                <div className="space-y-2">
                  <p className={`text-base font-medium flex items-center gap-2 ${answers[i] === q.correct ? 'text-emerald-700' : 'text-red-700'}`}>
                    {answers[i] === q.correct ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                    Tu respuesta: {q.options[answers[i]]}
                  </p>
                  {answers[i] !== q.correct && (
                    <p className="text-base font-medium flex items-center gap-2 text-emerald-700 mt-2">
                      <CheckCircle2 size={20} />
                      Respuesta correcta: {q.options[q.correct]}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => { setCurrentQuestion(0); setAnswers([]); setShowResults(false); }}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-lg rounded-2xl transition-colors"
            >
              <RotateCcw size={24} /> Reintentar Test
            </button>
            <Link 
              to="/temario"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-lg rounded-2xl transition-colors shadow-xl shadow-amber-400/30"
            >
              Volver al Inicio <ArrowRight size={24} />
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
