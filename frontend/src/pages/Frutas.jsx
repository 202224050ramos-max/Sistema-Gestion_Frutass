import { useState, useEffect } from 'react';
import api from '../services/api';
import Alerta from '../components/Alerta';

const Frutas = () => {
  const [frutas, setFrutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [alerta, setAlerta] = useState({ tipo: '', mensaje: '' });

  // Estados del formulario de alta (ajusta los nombres si tu modelo backend usa otros)
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [temporada, setTemporada] = useState('');

  // 1. Consultar listado de frutas (GET /fruta/buscar)
  const obtenerFrutas = async () => {
    try {
      setCargando(true);
      const { data } = await api.get('/fruta/buscar');
      // Soporta tanto si el backend devuelve un array directo o { frutas: [...] } / { data: [...] }
      const lista = Array.isArray(data) ? data : data.frutas || data.data || [];
      setFrutas(lista);
    } catch (error) {
      const msg = error.response?.data?.mensaje || error.response?.data?.message || 'Error al cargar el inventario de frutas';
      setAlerta({ tipo: 'error', mensaje: msg });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerFrutas();
  }, []);

  // 2. Registrar nueva fruta (POST /fruta/alta)
  const handleAgregarFruta = async (e) => {
    e.preventDefault();
    setAlerta({ tipo: '', mensaje: '' });

    try {
      const nuevaFruta = {
        nombre,
        precio: Number(precio),
        cantidad: Number(cantidad),
        ...(temporada && { temporada }),
      };

      await api.post('/fruta/alta', nuevaFruta);

      setAlerta({ tipo: 'exito', mensaje: 'Fruta registrada correctamente' });
      // Limpiar formulario y recargar la tabla
      setNombre('');
      setPrecio('');
      setCantidad('');
      setTemporada('');
      obtenerFrutas();
    } catch (error) {
      const msg = error.response?.data?.mensaje || error.response?.data?.message || 'Error al registrar la fruta';
      setAlerta({ tipo: 'error', mensaje: msg });
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '2rem auto', padding: '0 1rem' }}>
      <h2>Gestión de Frutas</h2>

      <Alerta
        tipo={alerta.tipo}
        mensaje={alerta.mensaje}
        onClose={() => setAlerta({ tipo: '', mensaje: '' })}
      />

      {/* Formulario de Alta */}
      <form
        onSubmit={handleAgregarFruta}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
          padding: '1.25rem',
          border: '1px solid #d1d5db',
          borderRadius: '8px',
          marginBottom: '2rem',
          backgroundColor: '#f9fafb',
        }}
      >
        <div>
          <label htmlFor="nombre">Nombre:</label>
          <input
            id="nombre"
            type="text"
            placeholder="Ej. Mango"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
          />
        </div>

        <div>
          <label htmlFor="precio">Precio ($):</label>
          <input
            id="precio"
            type="number"
            step="0.01"
            min="0"
            placeholder="Ej. 35.50"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
          />
        </div>

        <div>
          <label htmlFor="cantidad">Cantidad / Stock:</label>
          <input
            id="cantidad"
            type="number"
            min="0"
            placeholder="Ej. 50"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
          />
        </div>

        <div>
          <label htmlFor="temporada">Temporada:</label>
          <input
            id="temporada"
            type="text"
            placeholder="Ej. Primavera"
            value={temporada}
            onChange={(e) => setTemporada(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '0.6rem',
              backgroundColor: '#10b981',
              color: '#ffffff',
              border: 'none',
              borderRadius: '5px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            + Agregar Fruta
          </button>
        </div>
      </form>

      {/* Tabla de Listado */}
      {cargando ? (
        <p>Cargando frutas...</p>
      ) : frutas.length === 0 ? (
        <p>No hay frutas registradas en el inventario.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
              <th style={{ padding: '0.75rem' }}>Nombre</th>
              <th style={{ padding: '0.75rem' }}>Precio</th>
              <th style={{ padding: '0.75rem' }}>Cantidad</th>
              <th style={{ padding: '0.75rem' }}>Temporada</th>
            </tr>
          </thead>
          <tbody>
            {frutas.map((fruta) => (
              <tr key={fruta._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '0.75rem' }}>{fruta.nombre}</td>
                <td style={{ padding: '0.75rem' }}>${fruta.precio}</td>
                <td style={{ padding: '0.75rem' }}>{fruta.cantidad ?? fruta.stock ?? 0}</td>
                <td style={{ padding: '0.75rem' }}>{fruta.temporada || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Frutas;