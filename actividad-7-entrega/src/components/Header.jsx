function Header() {
  return (
    <header className="header">
      <button className="icono" aria-label="Abrir menú">
        ☰
      </button>
      <div className="marca">
        <h1>Verona</h1>
        <p>En el amor y en la poesía todo vale.</p>
      </div>
      <button className="icono logoBoton" aria-label="Ver logo">
        <img src="/imagenes/logo-vs.png" alt="Logo de Verona" />
      </button>
    </header>
  );
}

export default Header;
