const REDES = [
  { n: 'Facebook', u: 'https://facebook.com' },
  { n: 'Instagram', u: 'https://instagram.com' },
  { n: 'WhatsApp', u: 'https://wa.me/520000000000' },
  { n: 'TikTok', u: 'https://tiktok.com' },
]

export default function RedesSociales() {
  return (
    <section className="texto">
      <h1>Redes sociales</h1>
      <p>Síguenos para ver novedades y promociones.</p>
      <div className="botones">
        {REDES.map((r) => (
          <a key={r.n} className="btn" href={r.u} target="_blank" rel="noreferrer">{r.n}</a>
        ))}
      </div>
    </section>
  )
}
