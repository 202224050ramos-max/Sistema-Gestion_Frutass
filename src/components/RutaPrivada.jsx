import { Navigate, Outlet } from 'react-router-dom';

/**
 * Componente de protección de rutas privadas.
 * Verifica si existe un token JWT guardado en localStorage.
 * Si no existe o está vacío, redirige al usuario a /login.
 */
const RutaPrivada = ({ children }) => {
  const token = localStorage.getItem('token');

  // Si no hay token o solo contiene espacios en blanco, redirige a /login
  if (!token || token.trim() === '') {
    return <Navigate to="/login" replace />;
  }

  // Soporta tanto uso como contenedor (<RutaPrivada><Frutas /></RutaPrivada>)
  // como ruta anidada en React Router (<Route element={<RutaPrivada />}>)
  return children ? children : <Outlet />;
};

export default RutaPrivada;