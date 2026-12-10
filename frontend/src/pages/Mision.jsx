
export default function Mision() {
  return (
    <section className="filosofia" id="mision-vision">

      <div className="filosofia-header">
        <span>NUESTRA ESENCIA</span>
        <h1>Lo que nos representa</h1>
        <p>
          Trabajamos cada día con dedicación para ofrecer
          una experiencia de calidad a nuestros clientes.
        </p>
      </div>

      <div className="filosofia-grid">

        <article className="filosofia-card principal">
          <span className="numero">01</span>
          <h2>Nuestra misión</h2>
          <p>
            Ofrecer una selección de vinos y tequilas de calidad,
            brindando atención personalizada, precios competitivos
            y confianza en cada compra.
          </p>
        </article>

        <article className="filosofia-card">
          <span className="numero">02</span>
          <h2>Nuestra visión</h2>
          <p>
            Convertirnos en una tienda reconocida por nuestra
            variedad, servicio y compromiso con productores
            independientes.
          </p>
        </article>

      </div>

      <div className="valores-header">
        <span>03</span>
        <h2>Nuestros valores</h2>
        <p>Los principios que guían nuestro trabajo.</p>
      </div>

      <div className="valores-grid">

        <div className="valor-item">
          <span>✦</span>
          <h3>Calidad</h3>
          <p>Productos cuidadosamente seleccionados.</p>
        </div>

        <div className="valor-item">
          <span>✦</span>
          <h3>Honestidad</h3>
          <p>Información clara y atención transparente.</p>
        </div>

        <div className="valor-item">
          <span>✦</span>
          <h3>Respeto</h3>
          <p>Valoramos el trabajo de cada productor.</p>
        </div>

        <div className="valor-item">
          <span>✦</span>
          <h3>Responsabilidad</h3>
          <p>Promovemos decisiones de compra informadas.</p>
        </div>

      </div>

    </section>
  )
}
