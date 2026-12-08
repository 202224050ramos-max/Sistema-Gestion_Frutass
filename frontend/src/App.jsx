import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RutaPrivada from './components/RutaPrivada';
import Login from './pages/Login';
import Registro from './pages/Registro';

// Vistas placeholder mientras Emir y Semiramis completan los módulos en 06/12 y 07/12
const FrutasPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Módulo de Frutas (En construcción)</h2></div>;
const VentasPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Módulo de Ventas (En construcción)</h2></div>;

function App() {
  return (
    <BrowserRouter>
      {/* Aquí se integrará <Navbar /> de Emir */}
      <Routes>
        {/* Rutas públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        {/* Rutas protegidas (usan el <Outlet /> de RutaPrivada) */}
        <Route element={<RutaPrivada />}>
          <Route path="/frutas" element={<FrutasPlaceholder />} />
          <Route path="/ventas" element={<VentasPlaceholder />} />
        </Route>

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
