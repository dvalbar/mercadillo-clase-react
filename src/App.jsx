import { useState } from "react";
import { Catalogo } from "./components/Catalogo/Catalogo";
import { productos } from "./datos";
import { Panel } from "./components/Panel/Panel";
import { Filtros } from "./components/Filtros/Filtros";
import { Carrito } from "./components/Carrito/Carrito";
import "./App.css";

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [checkbox, setCheckbox] = useState(false);

  const [carrito, setCarrito] = useState([]);

  const productosFiltrados = productos.filter(
    (producto) =>
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
      (!checkbox || producto.stock > 0),
  );

  function anadirCarrito(id, nombre, precio, stock) {
    const yaEsta = carrito.some((item) => item.id === id);

    if (yaEsta) {
      setCarrito(
        carrito.map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item,
        ),
      );
    } else {
      setCarrito([...carrito, { id, nombre, precio, stock, cantidad: 1 }]);
    }
  }

  function quitar(id) {
    setCarrito(carrito.filter((item) => item.id !== id));
  }

  function cambiarCantidad(id, cambio) {
    setCarrito(
      carrito
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + cambio } : item,
        )
        .filter((item) => item.cantidad > 0),
    );
  }

  const total = carrito.reduce(
    (suma, item) => suma + item.precio * item.cantidad,
    0,
  );

  return (
    <main>
      <Filtros onBuscar={setBusqueda} onSoloStock={setCheckbox} />
      <p>
        Mostrando {productosFiltrados.length} de {productos.length} productos
      </p>
      <Panel titulo={"Catálogo"}>
        <Catalogo
          productos={productosFiltrados}
          onAnadir={anadirCarrito}
          carrito={carrito}
        />
      </Panel>
      <br />
      <Panel titulo={"Carrito"}>
        <Carrito
          carrito={carrito}
          onQuitar={quitar}
          onCambiar={cambiarCantidad}
        />
      </Panel>
      {carrito.length > 0 ? (
        <p>Total: {total.toFixed(2)} €</p>
      ) : (
        <p>Tu carrito está vacío</p>
      )}
    </main>
  );
}

export default App;
