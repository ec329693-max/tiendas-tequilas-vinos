
import { useState } from "react";

const FOTOS = [
  {
    numero: "1",
    titulo: "Bodega",
    imagen: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80"
  },
  {
    numero: "2",
    titulo: "Barricas",
    imagen: "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    numero: "3",
    titulo: "Agave",
    imagen: "https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=1200&q=80"
  },
  {
    numero: "4",
    titulo: "Experiencias",
    imagen: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    numero: "5",
    titulo: "Tienda",
    imagen: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    numero: "6",
    titulo: "Eventos",
    imagen: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80"
  }
];

export default function Galeria() {
  const [fotoAbierta, setFotoAbierta] = useState(null);

  return (
    <section className="galeria" id="galeria">

      <div className="galeria-header">
        <span className="galeria-etiqueta">NUESTRA ESENCIA</span>
        <h2>Un espacio lleno de <em>historia</em></h2>
        <p>
          Explora nuestra galería y conoce los espacios,
          detalles y experiencias que nos distinguen.
        </p>
      </div>

      <div className="galeria-tabla-contenedor">
        <table className="galeria-tabla">
          <tbody>
            {[0, 1].map((fila) => (
              <tr key={fila}>
                {FOTOS.slice(fila * 3, fila * 3 + 3).map((foto) => (
                  <td key={foto.numero}>
                    <div className="galeria-elemento">

                      <button
                        className="galeria-foto"
                        onClick={() => setFotoAbierta(foto)}
                        aria-label={`Ver fotografía de ${foto.titulo}`}
                      >
                        <img
                          src={foto.imagen}
                          alt={foto.titulo}
                        />
                      </button>

                      <p className="galeria-pie">
                        {foto.numero}. {foto.titulo}
                      </p>

                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {fotoAbierta && (
        <div
          className="galeria-modal"
          onClick={() => setFotoAbierta(null)}
        >
          <div
            className="galeria-modal-caja"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="galeria-cerrar"
              onClick={() => setFotoAbierta(null)}
            >
              ×
            </button>

            <img
              src={fotoAbierta.imagen}
              alt={fotoAbierta.titulo}
            />

            <h2>{fotoAbierta.titulo}</h2>
          </div>
        </div>
      )}

    </section>
  );
}
