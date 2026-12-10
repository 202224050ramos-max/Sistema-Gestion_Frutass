import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RutaPrivada from './components/RutaPrivada';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Frutas from './pages/Frutas';
import Ventas from './pages/Ventas';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        <Route element={<RutaPrivada />}>
          <Route path="/frutas" element={<Frutas />} />
          <Route path="/ventas" element={<Ventas />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
