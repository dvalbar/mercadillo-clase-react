export function Filtros({ onBuscar, onSoloStock }) {
  return (
    <>
      <input
        type="text"
        placeholder="Buscar"
        onChange={(e) => onBuscar(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          onChange={(e) => onSoloStock(e.target.checked)}
        />
        Solo en stock
      </label>
    </>
  );
}
