export function Carrito({ carrito, onQuitar, onCambiar }) {
  return (
    <ul>
      {carrito.map((item) => (
        <li key={item.id}>
          {item.nombre} - {item.precio} € x {item.cantidad}
          <button onClick={() => onQuitar(item.id)}>Quitar</button>
          <button onClick={() => onCambiar(item.id, -1)}>−</button>
          <button
            disabled={item.cantidad >= item.stock}
            onClick={() => onCambiar(item.id, 1)}
          >
            +
          </button>
        </li>
      ))}
    </ul>
  );
}
