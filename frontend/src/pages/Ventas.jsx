import { useState, useEffect } from 'react';
import api from '../services/api';
import Alerta from '../components/Alerta';

const Ventas = () => {
  const [ventas, setVentas] = useState([]);
  const [frutas, setFrutas] = useState([]);
  const [frutaId, setFrutaId] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [alerta, setAlerta] = useState({ tipo: '', mensaje: '' });
  const [cargando, setCargando] = useState(true);

  const cargarDatos = async () => {
    try {
      setCargando(true);
      const [resVentas, resFrutas] = await Promise.all([
        api.get('/venta/buscar'),
        api.get('/fruta/buscar'),
      ]);
      setVentas(resVentas.data.ventas || []);
      setFrutas(resFrutas.data.frutas || []);
    } catch (error) {
      setAlerta({
        tipo: 'error',
        mensaje: error.response?.data?.mensaje || 'Error al cargar historial de ventas o catálogo',
      });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleRegistrarVenta = async (e) => {
    e.preventDefault();
    setAlerta({ tipo: '', mensaje: '' });

    const usuarioGuardado = JSON.parse(localStorage.getItem('usuario') || '{}');
    const usuarioId = usuarioGuardado.id || usuarioGuardado._id;

    if (!usuarioId) {
      setAlerta({ tipo: 'error', mensaje: 'Sesión inválida. Inicia sesión nuevamente.' });
      return;
    }

    try {
      const { data } = await api.post('/venta/alta', {
        usuario: usuarioId,
        fruta: frutaId,
        cantidad: Number(cantidad),
      });

      setAlerta({ tipo: 'exito', mensaje: data.mensaje || 'Venta registrada correctamente' });
      setFrutaId('');
      setCantidad(1);
      cargarDatos();
    } catch (error) {
      setAlerta({
        tipo: 'error',
        mensaje: error.response?.data?.mensaje || 'Error al registrar la venta',
      });
    }
  };

  const frutaSeleccionada = frutas.find((f) => f._id === frutaId);
  const totalEstimado = frutaSeleccionada ? Number(frutaSeleccionada.precio) * Number(cantidad || 0) : 0;

  return (
    <div style={{ maxWidth: '950px', margin: '2rem auto', padding: '0 1rem' }}>
      <h2>Registro e Historial de Ventas</h2>

      <Alerta
        tipo={alerta.tipo}
        mensaje={alerta.mensaje}
        onClose={() => setAlerta({ tipo: '', mensaje: '' })}
      />

      {/* Formulario POST /venta/alta */}
      <form
        onSubmit={handleRegistrarVenta}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          padding: '1.25rem',
          border: '1px solid #d1d5db',
          borderRadius: '8px',
          marginBottom: '2rem',
          backgroundColor: '#f9fafb',
        }}
      >
        <div>
          <label htmlFor="fruta">Fruta:</label>
          <select
            id="fruta"
            value={frutaId}
            onChange={(e) => setFrutaId(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
          >
            <option value="">-- Selecciona una fruta --</option>
            {frutas.map((f) => (
              <option key={f._id} value={f._id}>
                {f.nombre} (${Number(f.precio).toFixed(2)})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cantidad">Cantidad:</label>
          <input
            id="cantidad"
            type="number"
            min="1"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span>Total estimado:</span>
          <strong style={{ fontSize: '1.25rem', color: '#065f46' }}>
            ${totalEstimado.toFixed(2)}
          </strong>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '0.6rem',
              backgroundColor: '#2563eb',
              color: '#ffffff',
              border: 'none',
              borderRadius: '5px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Registrar Venta
          </button>
        </div>
      </form>

      {/* Tabla poblada GET /venta/buscar */}
      {cargando ? (
        <p>Cargando historial de ventas...</p>
      ) : ventas.length === 0 ? (
        <p>No hay ventas registradas todavía.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
              <th style={{ padding: '0.75rem' }}>Vendedor</th>
              <th style={{ padding: '0.75rem' }}>Fruta</th>
              <th style={{ padding: '0.75rem' }}>Categoría</th>
              <th style={{ padding: '0.75rem' }}>Precio Unit.</th>
              <th style={{ padding: '0.75rem' }}>Cantidad</th>
              <th style={{ padding: '0.75rem' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map((venta) => (
              <tr key={venta._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '0.75rem' }}>{venta.usuario?.nombre || 'N/A'}</td>
                <td style={{ padding: '0.75rem' }}>{venta.fruta?.nombre || 'Fruta eliminada'}</td>
                <td style={{ padding: '0.75rem' }}>{venta.fruta?.categoria || '-'}</td>
                <td style={{ padding: '0.75rem' }}>
                  {venta.fruta?.precio !== undefined ? `$${Number(venta.fruta.precio).toFixed(2)}` : '-'}
                </td>
                <td style={{ padding: '0.75rem' }}>{venta.cantidad}</td>
                <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>${Number(venta.total).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Ventas;