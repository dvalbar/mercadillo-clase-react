export function Producto({
  id,
  nombre,
  precio,
  stock,
  categoria = "General",
  onAnadir,
  enCarrito,
}) {
  const nombreMayus = nombre.toUpperCase();

  return (
    <section>
      <p>{nombreMayus}</p>
      <p>{precio} €</p>
      <p style={{ color: stock ? "green" : "red" }}>
        {stock ? "En stock" : "Agotado"}
      </p>
      {precio < 5 && <span>Oferta</span>}
      <p>{categoria}</p>
      <button
        disabled={stock === 0 || enCarrito >= stock}
        onClick={() => onAnadir(id, nombre, precio, stock)}
      >
        Añadir al carrito
      </button>
      <br />
    </section>
  );
}
