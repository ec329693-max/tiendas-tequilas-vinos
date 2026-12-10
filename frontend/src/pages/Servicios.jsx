
const SERVICIOS = [
  {
    numero: '01',
    titulo: 'Venta al mayoreo',
    descripcion: 'Ofrecemos precios especiales y atención para negocios, restaurantes y establecimientos.',
    etiqueta: 'VENTAS'
  },
  {
    numero: '02',
    titulo: 'Eventos y celebraciones',
    descripcion: 'Te orientamos para seleccionar productos y organizar pedidos para ocasiones especiales.',
    etiqueta: 'EVENTOS'
  },
  {
    numero: '03',
    titulo: 'Regalos especiales',
    descripcion: 'Preparamos presentaciones personalizadas para obsequios empresariales y ocasiones especiales.',
    etiqueta: 'REGALOS'
  },
  {
    numero: '04',
    titulo: 'Asesoría de productos',
    descripcion: 'Compartimos información sobre las características y procedencia de nuestros productos.',
    etiqueta: 'ASESORÍA'
  },
  {
    numero: '05',
    titulo: 'Atención y pedidos',
    descripcion: 'Brindamos atención cercana para resolver dudas y dar seguimiento a tus solicitudes.',
    etiqueta: 'ATENCIÓN'
  },
  {
    numero: '06',
    titulo: 'Entrega a domicilio',
    descripcion: 'Facilitamos la entrega de pedidos mediante opciones de envío disponibles.',
    etiqueta: 'ENTREGAS'
  },
  {
    numero: '07',
    titulo: 'Atención a empresas',
    descripcion: 'Ofrecemos soluciones personalizadas para empresas y establecimientos comerciales.',
    etiqueta: 'EMPRESAS'
  },
  {
    numero: '08',
    titulo: 'Pedidos personalizados',
    descripcion: 'Ayudamos a nuestros clientes a encontrar opciones de productos según sus preferencias y necesidades.',
    etiqueta: 'PEDIDOS'
  }
]

export default function Servicios() {
  return (
    <section className="servicios" id="servicios-productos">

      <div className="servicios-header">
        <span>NUESTRO COMPROMISO</span>

        <h1>Servicios para ti</h1>

        <p>
          Ofrecemos atención personalizada y soluciones
          para diferentes necesidades y ocasiones.
        </p>
      </div>

      <div className="servicios-grid">

        {SERVICIOS.map((servicio) => (
          <article
            className="servicio-card"
            key={servicio.numero}
          >

            <div className="servicio-superior">

              <span className="servicio-numero">
                {servicio.numero}
              </span>

              <span className="servicio-etiqueta">
                {servicio.etiqueta}
              </span>

            </div>

            <div className="servicio-contenido">

              <h2>{servicio.titulo}</h2>

              <p>{servicio.descripcion}</p>

            </div>

            <div className="servicio-inferior">

              <span>Vinos & Tequilas</span>

              <span>✦</span>

            </div>

          </article>
        ))}

      </div>

    </section>
  )
}
