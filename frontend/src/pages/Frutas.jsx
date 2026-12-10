import { useState, useEffect } from 'react';
import api from '../services/api';
import Alerta from '../components/Alerta';

const Frutas = () => {
  const [frutas, setFrutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [alerta, setAlerta] = useState({ tipo: '', mensaje: '' });

  // Estados para alta
  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState('');
  const [precio, setPrecio] = useState('');

  // Estados para edición (PUT /fruta/actualizar/:id)
  const [editandoId, setEditandoId] = useState(null);
  const [editNombre, setEditNombre] = useState('');
  const [editCategoria, setEditCategoria] = useState('');
  const [editPrecio, setEditPrecio] = useState('');

  const obtenerFrutas = async () => {
    try {
      setCargando(true);
      const { data } = await api.get('/fruta/buscar');
      setFrutas(data.frutas || []);
    } catch (error) {
      setAlerta({
        tipo: 'error',
        mensaje: error.response?.data?.mensaje || 'Error al cargar el inventario de frutas',
      });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerFrutas();
  }, []);

  // Alta: POST /fruta/alta
  const handleAgregarFruta = async (e) => {
    e.preventDefault();
    setAlerta({ tipo: '', mensaje: '' });

    try {
      const { data } = await api.post('/fruta/alta', {
        nombre,
        categoria,
        precio: Number(precio),
      });

      setAlerta({ tipo: 'exito', mensaje: data.mensaje || 'Fruta registrada correctamente' });
      setNombre('');
      setCategoria('');
      setPrecio('');
      obtenerFrutas();
    } catch (error) {
      setAlerta({
        tipo: 'error',
        mensaje: error.response?.data?.mensaje || 'Error al registrar la fruta',
      });
    }
  };

  // Activar modo edición en una fila
  const iniciarEdicion = (fruta) => {
    setEditandoId(fruta._id);
    setEditNombre(fruta.nombre);
    setEditCategoria(fruta.categoria);
    setEditPrecio(fruta.precio);
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setEditNombre('');
    setEditCategoria('');
    setEditPrecio('');
  };

  // Actualizar: PUT /fruta/actualizar/:id
  const handleGuardarEdicion = async (id) => {
    setAlerta({ tipo: '', mensaje: '' });

    try {
      const { data } = await api.put(`/fruta/actualizar/${id}`, {
        nombre: editNombre,
        categoria: editCategoria,
        precio: Number(editPrecio),
      });

      setAlerta({ tipo: 'exito', mensaje: data.mensaje || 'Fruta actualizada correctamente' });
      cancelarEdicion();
      obtenerFrutas();
    } catch (error) {
      setAlerta({
        tipo: 'error',
        mensaje: error.response?.data?.mensaje || 'Error al actualizar la fruta',
      });
    }
  };

  // Eliminar: DELETE /fruta/borrar/:id
  const handleEliminarFruta = async (id, nombreFruta) => {
    if (!window.confirm(`¿Seguro que deseas eliminar "${nombreFruta}"?`)) return;

    setAlerta({ tipo: '', mensaje: '' });

    try {
      const { data } = await api.delete(`/fruta/borrar/${id}`);
      setAlerta({ tipo: 'exito', mensaje: data.mensaje || 'Fruta eliminada correctamente' });
      obtenerFrutas();
    } catch (error) {
      setAlerta({
        tipo: 'error',
        mensaje: error.response?.data?.mensaje || 'Error al eliminar la fruta',
      });
    }
  };

  return (
    <div style={{ maxWidth: '950px', margin: '2rem auto', padding: '0 1rem' }}>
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
          <label htmlFor="nombre">Nombre:</label>
          <input
            id="nombre"
            type="text"
            placeholder="Ej. Mango Ataulfo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
          />
        </div>

        <div>
          <label htmlFor="categoria">Categoría:</label>
          <input
            id="categoria"
            type="text"
            placeholder="Ej. Tropical"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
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

      {/* Tabla CRUD */}
      {cargando ? (
        <p>Cargando frutas...</p>
      ) : frutas.length === 0 ? (
        <p>No hay frutas registradas en el inventario.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
              <th style={{ padding: '0.75rem' }}>Nombre</th>
              <th style={{ padding: '0.75rem' }}>Categoría</th>
              <th style={{ padding: '0.75rem' }}>Precio</th>
              <th style={{ padding: '0.75rem' }}>Fecha Registro</th>
              <th style={{ padding: '0.75rem' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {frutas.map((fruta) => (
              <tr key={fruta._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                {editandoId === fruta._id ? (
                  <>
                    <td style={{ padding: '0.5rem' }}>
                      <input
                        type="text"
                        value={editNombre}
                        onChange={(e) => setEditNombre(e.target.value)}
                        style={{ width: '100%', padding: '0.35rem' }}
                      />
                    </td>
                    <td style={{ padding: '0.5rem' }}>
                      <input
                        type="text"
                        value={editCategoria}
                        onChange={(e) => setEditCategoria(e.target.value)}
                        style={{ width: '100%', padding: '0.35rem' }}
                      />
                    </td>
                    <td style={{ padding: '0.5rem' }}>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={editPrecio}
                        onChange={(e) => setEditPrecio(e.target.value)}
                        style={{ width: '100%', padding: '0.35rem' }}
                      />
                    </td>
                    <td style={{ padding: '0.75rem' }}>
                      {fruta.fecha_creacion
                        ? new Date(fruta.fecha_creacion).toLocaleDateString('es-MX')
                        : '-'}
                    </td>
                    <td style={{ padding: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                      <button
                        type="button"
                        onClick={() => handleGuardarEdicion(fruta._id)}
                        style={{ backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '0.4rem 0.7rem', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Guardar
                      </button>
                      <button
                        type="button"
                        onClick={cancelarEdicion}
                        style={{ backgroundColor: '#6b7280', color: '#fff', border: 'none', padding: '0.4rem 0.7rem', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Cancelar
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td style={{ padding: '0.75rem' }}>{fruta.nombre}</td>
                    <td style={{ padding: '0.75rem' }}>{fruta.categoria}</td>
                    <td style={{ padding: '0.75rem' }}>${Number(fruta.precio).toFixed(2)}</td>
                    <td style={{ padding: '0.75rem' }}>
                      {fruta.fecha_creacion
                        ? new Date(fruta.fecha_creacion).toLocaleDateString('es-MX')
                        : '-'}
                    </td>
                    <td style={{ padding: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                      <button
                        type="button"
                        onClick={() => iniciarEdicion(fruta)}
                        style={{ backgroundColor: '#f59e0b', color: '#fff', border: 'none', padding: '0.4rem 0.7rem', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEliminarFruta(fruta._id, fruta.nombre)}
                        style={{ backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '0.4rem 0.7rem', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Eliminar
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Frutas;