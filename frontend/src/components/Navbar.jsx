import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  useLocation(); // Fuerza actualización del Navbar en cada cambio de ruta

  const token = localStorage.getItem('token');
  const estaAutenticado = Boolean(token && token !== 'undefined' && token !== 'null');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    navigate('/login', { replace: true });
  };

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#1f2937',
        color: '#ffffff',
      }}
    >
      <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
        <Link to={estaAutenticado ? '/frutas' : '/login'} style={{ color: '#ffffff', textDecoration: 'none' }}>
          Sistema de Frutas
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
        {estaAutenticado ? (
          <>
            <Link to="/frutas" style={{ color: '#e5e7eb', textDecoration: 'none' }}>
              Frutas
            </Link>
            <Link to="/ventas" style={{ color: '#e5e7eb', textDecoration: 'none' }}>
              Ventas
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              style={{
                backgroundColor: '#ef4444',
                color: '#ffffff',
                border: 'none',
                padding: '0.45rem 0.9rem',
                borderRadius: '5px',
                cursor: 'pointer',
              }}
            >
              Cerrar Sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#e5e7eb', textDecoration: 'none' }}>
              Iniciar Sesión
            </Link>
            <Link to="/registro" style={{ color: '#e5e7eb', textDecoration: 'none' }}>
              Registro
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;