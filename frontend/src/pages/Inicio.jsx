
export default function Inicio({ ir }) {
  return (
    <>
      <section className="hero" id="inicio">

        <div className="hero-fondo"></div>
        <div className="hero-overlay"></div>

        <div className="hero-contenido">

          <span className="hero-etiqueta">
            ✦ VINOS & TEQUILAS ✦
          </span>

          <h1>
            Un brindis por
            <br />
            <span>los mejores momentos</span>
          </h1>

          <div className="hero-linea"></div>

          <p>
            Descubre nuestra selección de vinos y tequilas.
            Sabores especiales, calidad y tradición para
            acompañar tus mejores celebraciones.
          </p>

          <div className="botones hero-botones">
            <button
              className="btn btn-sec hero-btn-secundario"
              onClick={() => ir('contacto')}
            >
              Contáctanos ✦
            </button>
          </div>

          <div className="hero-pie">
            <span>CALIDAD</span>
            <i>✦</i>
            <span>TRADICIÓN</span>
            <i>✦</i>
            <span>EXCELENCIA</span>
          </div>

        </div>

        <div className="hero-decoracion">
          <div className="hero-circulo">
            <div className="hero-circulo-interior">
              <span className="hero-iniciales">V&T</span>
              <div className="hero-ornamento">✦</div>
              <p>Tradición y elegancia</p>
              <span className="hero-circulo-final">
                UN BRINDIS ESPECIAL
              </span>
            </div>
          </div>
        </div>

      </section>

      {/* MAPA DE GOOGLE */}

      <section className="mapa-tienda">
        <h2>📍 Encuéntranos</h2>
        <p>
          Ubica tiendas de vinos y licores en San Felipe del Progreso.
        </p>

        <iframe
          src="https://www.google.com/maps?q=tienda+de+vinos+y+licores+San+Felipe+del+Progreso+Mexico&output=embed"
          width="100%"
          height="350"
          style={{ border: 0, borderRadius: "15px" }}
          loading="lazy"
          allowFullScreen
          title="Mapa de tiendas de vinos y tequilas"
        ></iframe>
      </section>

    </>
  )
}
