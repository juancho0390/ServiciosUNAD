import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Temario from './pages/Temario';
import Homologaciones from './pages/Homologaciones';
import OpcionGrado from './pages/OpcionGrado';
import ComponentePractico from './pages/ComponentePractico';
import TestHomologaciones from './pages/TestHomologaciones';
import TestOpcionGrado from './pages/TestOpcionGrado';
import TestComponentePractico from './pages/TestComponentePractico';
import Progreso from './pages/Progreso';
import Perfil from './pages/Perfil';
import Ayuda from './pages/Ayuda';
import Biblioteca from './pages/Biblioteca';
import Bienestar from './pages/Bienestar';
import Calendario from './pages/Calendario';
import Tramites from './pages/Tramites';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Login />} />
          <Route path="/temario" element={<Temario />} />
          <Route path="/homologaciones" element={<Homologaciones />} />
          <Route path="/opcion-grado" element={<OpcionGrado />} />
          <Route path="/componente-practico" element={<ComponentePractico />} />
          <Route path="/test-homologaciones" element={<TestHomologaciones />} />
          <Route path="/test-opcion-grado" element={<TestOpcionGrado />} />
          <Route path="/test-componente-practico" element={<TestComponentePractico />} />
          <Route path="/progreso" element={<Progreso />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/ayuda" element={<Ayuda />} />
          <Route path="/biblioteca" element={<Biblioteca />} />
          <Route path="/bienestar" element={<Bienestar />} />
          <Route path="/calendario" element={<Calendario />} />
          <Route path="/tramites" element={<Tramites />} />
        </Route>
      </Routes>
    </Router>
  );
}
