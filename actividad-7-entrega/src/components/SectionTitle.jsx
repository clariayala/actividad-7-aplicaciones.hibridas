function SectionTitle({ children, accion }) {
  return (
    <div className="tituloSeccion">
      <h2>{children}</h2>
      {accion && <button>{accion} ›</button>}
    </div>
  );
}

export default SectionTitle;
