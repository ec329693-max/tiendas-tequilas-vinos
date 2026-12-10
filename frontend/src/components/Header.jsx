
import { useState } from 'react'
import { PAGINAS, MENU } from '../App.jsx'

export default function Header({ pagina, ir }) {
  const [administracionAbierta, setAdministracionAbierta] = useState(false)

  const opcionesAdministracion = ['fabricantes', 'articulos']

  // Evita que Fabricantes y Artículos aparezcan también
  // como opciones normales del menú principal
  const menuPrincipal = MENU.filter(
    (id) => !opcionesAdministracion.includes(id)
  )

  return (
    <header className="header">
      <button className="logo" onClick={() => ir('inicio')}>
        <span className="logo-decoracion">✦</span>
        <span className="logo-nombre">
          <span>VINOS</span>
          <span className="logo-ampersand">&</span>
          <span>TEQUILAS</span>
          <small>TRADICIÓN EN CADA COPA</small>
        </span>
      </button>

      <nav className="nav" aria-label="Principal">
        {menuPrincipal.map((id) => {
          const p = PAGINAS.find((x) => x.id === id)

          if (!p) return null

          return (
            <button
              key={id}
              className={'btn-nav' + (pagina === id ? ' activo' : '')}
              aria-current={pagina === id ? 'page' : undefined}
              onClick={() => ir(id)}
            >
              {p.nombre}
            </button>
          )
        })}

        {/* MENÚ ADMINISTRACIÓN */}
        <div className="administracion">
          <button
            className={
              'btn-nav btn-administracion' +
              (opcionesAdministracion.includes(pagina) ? ' activo' : '')
            }
            onClick={() =>
              setAdministracionAbierta(!administracionAbierta)
            }
            aria-expanded={administracionAbierta}
          >
            Administración
            <span className="flecha">
              {administracionAbierta ? '▲' : '▼'}
            </span>
          </button>

          {administracionAbierta && (
            <div className="submenu-administracion">
              {opcionesAdministracion.map((id) => {
                const p = PAGINAS.find((x) => x.id === id)

                if (!p) return null

                return (
                  <button
                    key={id}
                    className={
                      'btn-submenu' + (pagina === id ? ' activo' : '')
                    }
                    onClick={() => {
                      ir(id)
                      setAdministracionAbierta(false)
                    }}
                  >
                    {id === 'fabricantes' ? '🏭' : '📦'} {p.nombre}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
