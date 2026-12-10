const CLIENTES = ['Restaurante La Hacienda', 'Hotel Sierra Madre', 'Bar El Agave', 'Salón Jardín Real', 'Cantina Los Arcos', 'Casa Olivo']

export default function Clientes() {
  return (
    <section>
      <h1>Clientes</h1>
      <p>Restaurantes, hoteles y familias que confían en nuestra selección.</p>
      <div className="rejilla">
        {CLIENTES.map((c) => (
          <div key={c} className="tarjeta centrado">{c}</div>
        ))}
      </div>
    </section>
  )
}
