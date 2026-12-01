export function Panel({ titulo, children }) {
  return (
    <div style={{ border: "2px solid black", padding: "10px" }}>
      <h2>{titulo}</h2>
      {children}
    </div>
  );
}
