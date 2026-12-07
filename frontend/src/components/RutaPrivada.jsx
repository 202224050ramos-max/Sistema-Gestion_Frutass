import { Navigate, Outlet } from 'react-router-dom';

const RutaPrivada = () => {
  const token = localStorage.getItem('token');
  const estaAutenticado = Boolean(token && token !== 'undefined' && token !== 'null');

  if (!estaAutenticado) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default RutaPrivada;