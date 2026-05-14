import { useState } from "react";
import Header from "../components/Header.jsx";
import Card from "../components/Card.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import ActionButton from "../components/ActionButton.jsx";
import { libros, consejos, palabras, timeline } from "../data.js";

function Home() {
  const autor = "William Shakespeare";

  const [seccionActiva, setSeccionActiva] = useState("Inicio");

  const botonesFooter = [
    { nombre: "Inicio", icono: "/iconos/inicio.svg" },
    { nombre: "Diccionario", icono: "/iconos/diccionario.svg" },
    { nombre: "Libros", icono: "/iconos/libros.svg" },
    { nombre: "Personajes", icono: "/iconos/personajes.svg" },
    { nombre: "Cuadros", icono: "/iconos/cuadros.svg" },
  ];
  return (
    <div className="app">
      <Header />

      <main>
        <section>
          <SectionTitle>Top 3 libros de Shakespeare</SectionTitle>
          <div className="grillaLibros">
            {libros.map((libro) => (
              <Card
                key={libro.id}
                titulo={libro.titulo}
                descripcion={libro.categoria}
                imagen={libro.imagen}
                numero={libro.id}
              >
                <p className="textoChico">{libro.descripcion}</p>
              </Card>
            ))}
          </div>
          <ActionButton>¿Por qué son los más leídos?</ActionButton>
        </section>

        <section>
          <SectionTitle>Biografía de Shakespeare</SectionTitle>
          <article className="bio">
            <img
              className="fotoAutor"
              src="/imagenes/shakespeare.jpg"
              alt="William Shakespeare"
            />
            <div>
              <h3>{autor}</h3>
              <p>1564 - 1616</p>
              <p>
                Dramaturgo, poeta y actor inglés, considerado uno de los
                escritores más importantes en lengua inglesa y uno de los más
                influyentes de la literatura universal.
              </p>
            </div>
          </article>
          <ActionButton>Ver biografía</ActionButton>
        </section>

        <section>
          <SectionTitle>Timeline de libros</SectionTitle>
          <div className="timeline">
            {timeline.map((item) => (
              <div className="momento" key={item.anio}>
                <span></span>
                <strong>{item.anio}</strong>
                <p>{item.texto}</p>
              </div>
            ))}
          </div>
          <ActionButton>Ver timeline completo</ActionButton>
        </section>

        <section>
          <SectionTitle>Consejos para leer a Shakespeare</SectionTitle>
          <div className="listaConsejos">
            {consejos.map((consejo, index) => (
              <button key={consejo} className="consejo">
                <span className="cuadroIcono">{index + 1}</span>
                {consejo}
                <span>›</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle accion="Ver todas">
            Sus palabras más usadas
          </SectionTitle>
          <div className="grillaPalabras">
            {palabras.map((item) => (
              <Card
                key={item.palabra}
                titulo={`${item.palabra} (${item.traduccion})`}
                descripcion={item.descripcion}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        {botonesFooter.map((boton) => (
          <button
            key={boton.nombre}
            className={seccionActiva === boton.nombre ? "activo" : ""}
            onClick={() => setSeccionActiva(boton.nombre)}
          >
            <img className="iconoFooter" src={boton.icono} alt="" />
            <span>{boton.nombre}</span>
          </button>
        ))}
      </footer>
    </div>
  );
}

export default Home;
