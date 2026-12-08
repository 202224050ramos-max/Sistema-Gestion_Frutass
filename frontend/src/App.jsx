import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RutaPrivada from './components/RutaPrivada';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Registro from './pages/Registro';

const FrutasPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Módulo de Frutas (En construcción)</h2></div>;
const VentasPlaceholder = () => <div style={{ padding: '2rem' }}><h2>Módulo de Ventas (En construcción)</h2></div>;

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Rutas públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        {/* Rutas protegidas */}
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