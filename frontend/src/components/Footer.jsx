export default function Footer({ ir }) {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Vinos &amp; Tequilas. Si eres menor de edad, no consumas alcohol.</p>
      <div className="footer-botones">
        <button className="btn-nav" onClick={() => ir('contacto')}>Contacto</button>
        <button className="btn-nav" onClick={() => ir('redes')}>Redes sociales</button>
        <button className="btn-nav" onClick={() => ir('aviso')}>Aviso de privacidad</button>
      </div>
    </footer>
  )
}
