import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";

// Noticias por categoría
const noticias = {
  tecnologia: [
    { id: 1, titulo: "¿Vale la pena cambiarse al nuevo iPhone 17? Lo que debe saber", descripcion: "Apple lanzó sus nuevos modelos de iPhone. La pregunta que de inmediato inunda las redes es: ¿vale la pena cambiarme al nuevo iPhone 17? Con la llegada de esta nueva familia, que incluye los modelos estándar, Pro, Pro Max y una nueva edición Air, Apple ha introducido cambios significativos que hacen esta decisión más compleja y, para algunos, más clara a la vez que en años anteriores." },
    { id: 2, titulo: "Guía para evitar ser engañado por las ‘deepfakes’", descripcion: "¿Puede diferenciar entre una imagen real o una creada por inteligencia artificial (IA)? Los avances en la tecnología IA han llevado a una realidad en la que no siempre es confiable lo que ven nuestros ojos y escuchan nuestros oídos. Con la IA se crean audios de un familiar pidiéndonos una transferencia de dinero o detalles de nuestras cuentas bancarias." },
  ],
  ciencia: [
    { id: 3, titulo: "Científicos buscan escuchar los latidos del corazón, con Inteligencia Artificial, para prevenir los infartos", descripcion: "Prevenir las enfermedades cardíacas ha sido una de las metas del investigador Joshua Hutcheson, pero lo que seguramente nunca le pasó por la cabeza fue que la ópera lo llevaría a escuchar los latidos de pacientes, y que la inteligencia artificial le daría sentido a ese propósito." },
    { id: 4, titulo: "El telescopio Chandra de la Nasa capta un agujero negro en crecimiento acelerado que supera los límites conocidos: ¿qué lo impulsa?", descripcion: "El Observatorio de rayos X Chandra de la Nasa identificó un agujero negro que está creciendo a una de las velocidades más rápidas jamás registradas. Este objeto, conocido como RACS J0320-35, se encuentra a unos 12.800 millones de años luz de la Tierra, esto significa que los astrónomos lo observan tan solo 920 millones de años después del inicio del universo." },
  ],
  arte: [
    { id: 5, titulo: "La colombiana que hace arte sobre minas de lápices, agujas y hasta pestañas; es la única microescultora del mundo", descripcion: "En un mundo acostumbrado a lo monumental, donde las obras de arte se alzan imponentes para captar miradas, existe una mujer que ha elegido el camino opuesto: el de lo minúsculo. Su arte no necesita metros cuadrados de lienzo ni toneladas de mármol, sino una mina, una aguja o una piedra diminuta." },
    { id: 6, titulo: "La historia de la primera obra de arte en Colombia que fue conservada con energía nuclear", descripcion: "Sandra Vargas trabajaba desde la casa el día que el jefe de comunicaciones del Museo Nacional la mandó a tomar fotos del equipo de conservación del museo y del Servicio Geológico de Colombia (SGC). Llegó con su “camarita” a la sede del SGC en la calle 26 con carrera 50 en Bogotá, y – ajena de sus causas – bajó hasta donde está enterrado, en un cuarto especial, el único reactor nuclear del país, en julio de 2021." },
  ],
};

// Página de inicio
function Inicio() {
  return (
    <main>
      <h2>Bienvenido a Noticias Accesibles NMB</h2>
      <p>Todas las noticias de ultima hora solo aca, en Noticias Accesibles NMB.</p>
      <p>Selecciona una categoría en la barra de navegación para leer las últimas noticias.</p>
    </main>
  );
}

// Página de contacto
function Contacto() {
  return (
    <main>
      <h2>Contacto</h2>
      <p>No hay nada que nos interese más que tu opinion</p>
      <p>Escríbenos a noticiasaccesiblesnmb@noticias.com</p>
    </main>
  );
}

// Página de categorías
function NoticiasCategoria({ categoria }) {
  return (
    <main>
      <h2>Noticias de {categoria.charAt(0).toUpperCase() + categoria.slice(1)}</h2>
      {noticias[categoria].map((n) => (
        <article key={n.id}>
          <h3>{n.titulo}</h3>
          <p>{n.descripcion}</p>
          <button aria-label={`Leer más sobre ${n.titulo}`}>Leer más</button>
        </article>
      ))}
    </main>
  );
}

function App() {
  return (
    <div>
      {/* Navbar principal */}
      <header>
        <h1>Noticias Accesibles NMB</h1>
        <nav aria-label="Menú principal">
          <ul className="navbar">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </nav>
      </header>

      {/* Navbar secundaria */}
      <nav aria-label="Categorías de noticias" className="subnav">
        <ul>
          <li><Link to="/tecnologia">Tecnología</Link></li>
          <li><Link to="/ciencia">Ciencia</Link></li>
          <li><Link to="/arte">Arte</Link></li>
        </ul>
      </nav>

      {/* Definición de rutas */}
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/tecnologia" element={<NoticiasCategoria categoria="tecnologia" />} />
        <Route path="/ciencia" element={<NoticiasCategoria categoria="ciencia" />} />
        <Route path="/arte" element={<NoticiasCategoria categoria="arte" />} />
      </Routes>

      {/* Footer */}
      <footer role="contentinfo">
        <p>© 2025 Noticias Accesibles - Tomas Cuervo Plata</p>
      </footer>
    </div>
  );
}

export default App;
