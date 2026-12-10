
import { useState } from "react";
import "./SobreNosotros.jsx";

function SobreNosotros() {
  const [reproduciendo, setReproduciendo] = useState(false);

  const narracion = () => {
    if (!("speechSynthesis" in window)) {
      alert("Tu navegador no admite la reproducción de audio.");
      return;
    }

    if (reproduciendo) {
      window.speechSynthesis.cancel();
      setReproduciendo(false);
      return;
    }

    const texto = `
      Bienvenidos a nuestra tienda de Vinos y Tequila.
      El vino es una bebida con una larga historia y tradición.
      Se obtiene de la fermentación de las uvas y existen diferentes
      variedades, aromas y sabores.
      Por otra parte, el tequila es una bebida tradicional mexicana
      que se obtiene del agave azul.
      Su elaboración requiere trabajo, paciencia y dedicación,
      desde el cultivo del agave hasta su destilación y embotellado.
      En nuestra tienda queremos compartir la cultura, la historia
      y la calidad que representan estas bebidas.
      Vinos y Tequila, tradición y calidad en cada botella.
    `;

    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "es-MX";
    voz.rate = 0.9;
    voz.pitch = 1;

    voz.onend = () => setReproduciendo(false);
    voz.onerror = () => setReproduciendo(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(voz);
    setReproduciendo(true);
  };

  const detenerAudio = () => {
    window.speechSynthesis.cancel();
    setReproduciendo(false);
  };

  return (
    <section className="sobre-nosotros" id="sobre-nosotros">

      <div className="sobre-encabezado">
        <span className="sobre-etiqueta">✦ NUESTRA HISTORIA ✦</span>
        <h2>Sobre nosotros</h2>
        <p>
          Somos una tienda dedicada a ofrecer vinos y tequilas,
          compartiendo tradición, calidad y cultura.
        </p>
      </div>

      <div className="sobre-valores">

        <article className="valor">
          <span className="valor-icono">🍷</span>
          <h3>Calidad</h3>
          <p>Productos seleccionados por su calidad y sabor.</p>
        </article>

        <article className="valor">
          <span className="valor-icono">🌵</span>
          <h3>Tradición</h3>
          <p>Compartimos la cultura del vino y del tequila mexicano.</p>
        </article>

        <article className="valor">
          <span className="valor-icono">🤝</span>
          <h3>Compromiso</h3>
          <p>Buscamos brindar una atención amable a nuestros clientes.</p>
        </article>

      </div>

      <div className="sobre-multimedia">

        <div className="multimedia-texto">

          <span className="sobre-etiqueta">
            ✦ ESCUCHA NUESTRA PRESENTACIÓN ✦
          </span>

          <h2>Conoce el mundo del vino y tequila</h2>

          <p>
            Descubre la historia, elaboración y tradición de estas
            bebidas representativas de nuestra cultura.
          </p>

          <div className="audio-contenedor">
            <div className="audio-icono">🎧</div>

            <h3>Audio: Vinos y Tequila</h3>

            <p>
              Escucha una breve presentación sobre nuestra tienda,
              el vino y el tequila.
            </p>

            <button
              className="boton-audio"
              onClick={narracion}
            >
              {reproduciendo ? "⏸ Detener audio" : "▶ Escuchar audio"}
            </button>

            {reproduciendo && (
              <p className="audio-estado">
                🔊 Reproduciendo narración...
              </p>
            )}

          </div>

        </div>

        <div className="video-contenedor">

          <span className="sobre-etiqueta">✦ VIDEO INFORMATIVO ✦</span>

          <h3>El proceso de elaboración del tequila</h3>

          <div className="video-marco">
            <iframe
              src="https://www.youtube.com/embed/PXInC2SK2I8"
              title="Proceso de elaboración del tequila"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>

          <p>
            Conoce cómo se transforma el agave en una de las bebidas
            tradicionales más representativas de México.
          </p>

        </div>

      </div>

    </section>
  );
}

export default SobreNosotros;
