
const TESTIMONIOS = [
  {
    numero: '01',
    texto: 'La atención fue muy buena y el pedido llegó correctamente empacado.',
    nombre: 'María G.',
    tipo: 'CLIENTA'
  },
  {
    numero: '02',
    texto: 'Recibimos una atención amable y nos orientaron con información clara sobre los productos.',
    nombre: 'Carlos y Ana',
    tipo: 'CLIENTES'
  },
  {
    numero: '03',
    texto: 'La atención para nuestro establecimiento ha sido organizada y profesional.',
    nombre: 'Ricardo M.',
    tipo: 'CLIENTE COMERCIAL'
  }
]

export default function Testimonios() {
  return (
    <section className="testimonios" id="testimonios">

      <div className="testimonios-header">
        <span>OPINIONES Y EXPERIENCIAS</span>
        <h1>Lo que dicen de nosotros</h1>
        <p>
          Conoce algunas experiencias de personas que han
          recibido atención en nuestra tienda.
        </p>
      </div>

      <div className="testimonios-grid">

        {TESTIMONIOS.map((x) => (
          <article className="testimonio-card" key={x.numero}>

            <div className="testimonio-superior">
              <span className="testimonio-numero">{x.numero}</span>
              <span className="testimonio-comilla">“</span>
            </div>

            <div className="testimonio-estrellas" aria-label="Decoración">
              ✦ ✦ ✦ ✦ ✦
            </div>

            <blockquote>
              <p>{x.texto}</p>
            </blockquote>

            <div className="testimonio-linea"></div>

            <div className="testimonio-persona">
              <div className="testimonio-avatar">
                {x.nombre.charAt(0)}
              </div>

              <div>
                <h3>{x.nombre}</h3>
                <span>{x.tipo}</span>
              </div>
            </div>

          </article>
        ))}

      </div>

      <div className="testimonios-final">
        <span>✦</span>
        <p>La confianza se construye con atención y compromiso.</p>
        <span>✦</span>
      </div>

    </section>
  )
}
