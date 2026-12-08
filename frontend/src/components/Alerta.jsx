const Alerta = ({ tipo = 'error', mensaje, onClose }) => {
  if (!mensaje) return null;

  const esExito = tipo === 'exito';

  const estilos = {
    padding: '0.85rem 1rem',
    marginBottom: '1rem',
    borderRadius: '6px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontWeight: '500',
    backgroundColor: esExito ? '#d1fae5' : '#fee2e2',
    color: esExito ? '#065f46' : '#991b1b',
    border: `1px solid ${esExito ? '#34d399' : '#f87171'}`,
  };

  return (
    <div style={estilos} role="alert">
      <span>{mensaje}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            fontWeight: 'bold',
            cursor: 'pointer',
            color: 'inherit',
            marginLeft: '1rem',
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default Alerta;