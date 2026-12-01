import { Producto } from "../Producto/Producto";

export function Catalogo({ productos, onAnadir, carrito }) {
  if (productos.length === 0) {
    return <p>No hay productos que coincidan.</p>;
  }

  return (
    <section>
      {productos.map((producto) => {
        const linea = carrito.find((item) => item.id === producto.id);
        const enCarrito = linea ? linea.cantidad : 0;

        return (
          <Producto
            key={producto.id}
            {...producto}
            onAnadir={onAnadir}
            enCarrito={enCarrito}
          />
        );
      })}
    </section>
  );
}
