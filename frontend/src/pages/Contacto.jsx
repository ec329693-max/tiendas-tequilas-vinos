
import { useState, useEffect } from 'react'

export default function Contacto() {
  const [enviado, setEnviado] = useState(false)
  const [cargando, setCargando] = useState(false)

  useEffect(() => {
    if (enviado) {
      const tiempo = setTimeout(() => {
        setEnviado(false)
      }, 3000)

      return () => clearTimeout(tiempo)
    }
  }, [enviado])

  const enviar = async (e) => {
    e.preventDefault()

    const formulario = e.target
    const datos = new FormData(formulario)

    setCargando(true)

    try {
      const respuesta = await fetch('https://formspree.io/f/xzegpddv', {
        method: 'POST',
        body: datos,
        headers: {
          Accept: 'application/json'
        }
      })

      if (respuesta.ok) {
        formulario.reset()
        setEnviado(true)
      } else {
        alert('No se pudo enviar el mensaje. Intenta nuevamente.')
      }
    } catch (error) {
      alert('Ocurrió un error al enviar el mensaje.')
    } finally {
      setCargando(false)
    }
  }

  if (enviado) {
    return (
      <section className="texto" id="contacto">
        <h1>¡Mensaje enviado correctamente!</h1>
        <p>Gracias por contactarnos. Te responderemos pronto.</p>
        <p>Regresando al formulario...</p>
      </section>
    )
  }

  return (
    <section className="texto" id="contacto">
      <h1>Contacto</h1>

      <form className="formulario" onSubmit={enviar}>
        <label>
          Nombre
          <input
            type="text"
            name="nombre"
            placeholder="Escribe tu nombre"
            required
          />
        </label>

        <label>
          Correo electrónico
          <input
            type="email"
            name="email"
            placeholder="Escribe tu correo"
            required
          />
        </label>

        <label>
          Mensaje
          <textarea
            name="mensaje"
            rows="5"
            placeholder="Escribe tu mensaje"
            required
          />
        </label>

        <button className="btn" type="submit" disabled={cargando}>
          {cargando ? 'Enviando...' : 'Enviar mensaje'}
        </button>
      </form>
    </section>
  )
}
