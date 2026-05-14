function Card({ titulo, descripcion, imagen, numero, children }) {
  return (
    <article className="card">
      {numero && <span className="numero">{numero}</span>}

      {imagen && (
        <img className="imagen" src={imagen} alt={titulo} />
      )}

      <div className="cardContenido">
        <h3>{titulo}</h3>
        {descripcion && <p>{descripcion}</p>}
        {children}
      </div>
    </article>
  );
}

export default Card;