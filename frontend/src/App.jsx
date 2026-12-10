
import { useState } from 'react'

import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

import Inicio from './pages/Inicio.jsx'
import Articulos from './pages/Articulos.jsx'
import SobreNosotros from './pages/SobreNosotros.jsx'
import Mision from './pages/Mision.jsx'
import Servicios from './pages/Servicios.jsx'
import Clientes from './pages/Clientes.jsx'
import Fabricantes from './pages/Fabricantes.jsx'
import Galeria from './pages/Galeria.jsx'
import Testimonios from './pages/Testimonios.jsx'
import Contacto from './pages/Contacto.jsx'
import RedesSociales from './pages/RedesSociales.jsx'
import AvisoPrivacidad from './pages/AvisoPrivacidad.jsx'

import './App.css'

export const PAGINAS = [
  { id: 'inicio', nombre: 'Inicio', componente: Inicio },
  { id: 'articulos', nombre: 'Artículos', componente: Articulos },
  { id: 'sobre', nombre: 'Sobre nosotros', componente: SobreNosotros },
  { id: 'mision', nombre: 'Misión', componente: Mision },
  { id: 'servicios', nombre: 'Servicios', componente: Servicios },
  { id: 'clientes', nombre: 'Clientes', componente: Clientes },
  { id: 'fabricantes', nombre: 'Fabricantes', componente: Fabricantes },
  { id: 'galeria', nombre: 'Galería', componente: Galeria },
  { id: 'testimonios', nombre: 'Testimonios', componente: Testimonios },
  { id: 'contacto', nombre: 'Contacto', componente: Contacto },
  { id: 'redes', nombre: 'Redes sociales', componente: RedesSociales },
  { id: 'aviso', nombre: 'Aviso de privacidad', componente: AvisoPrivacidad },
]

// Menú principal (Fabricantes y Artículos ahora están en Administración)
export const MENU = [
  'inicio',
  'sobre',
  'mision',
  'servicios',
  'clientes',
  'galeria',
  'testimonios',
  'contacto',
]

export default function App() {
  const [pagina, setPagina] = useState('inicio')

  const actual = PAGINAS.find((p) => p.id === pagina)
  const Pagina = actual.componente

  const ir = (id) => {
    setPagina(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Header pagina={pagina} ir={ir} />

      <main className="contenido">
        <Pagina ir={ir} />
      </main>

      <Footer ir={ir} />
    </>
  )
}
