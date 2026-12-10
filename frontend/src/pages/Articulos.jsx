
import { useEffect, useState } from "react";

function Articulos() {
  const API = "http://localhost:3000/api/articulos";
  const API_FABRICANTES = "http://localhost:3000/api/fabricantes";

  const [articulos, setArticulos] = useState([]);
  const [fabricantes, setFabricantes] = useState([]);

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [idfabricante, setIdfabricante] = useState("");
  const [idEditar, setIdEditar] = useState(null);

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  // BUSQUEDA POR ID, NOMBRE O FABRICANTE
  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [busqueda, setBusqueda] = useState("");

  // CONSULTAR ARTICULOS
  const obtenerArticulos = async () => {
    try {
      setCargando(true);
      setError("");

      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No fue posible consultar los artículos.");
      }

      const datos = await respuesta.json();

      if (!Array.isArray(datos)) {
        throw new Error("La respuesta de artículos no es válida.");
      }

      setArticulos(datos);

    } catch (err) {
      console.error("Error al consultar artículos:", err);
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  // CONSULTAR FABRICANTES
  const obtenerFabricantes = async () => {
    try {
      const respuesta = await fetch(API_FABRICANTES);

      if (!respuesta.ok) {
        throw new Error("No fue posible consultar los fabricantes.");
      }

      const datos = await respuesta.json();

      if (!Array.isArray(datos)) {
        throw new Error("La respuesta de fabricantes no es válida.");
      }

      setFabricantes(datos);

    } catch (err) {
      console.error("Error al consultar fabricantes:", err);
      setError(err.message);
    }
  };

  useEffect(() => {
    obtenerArticulos();
    obtenerFabricantes();
  }, []);

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setIdfabricante("");
    setIdEditar(null);
  };

  // INSERTAR O MODIFICAR ARTICULO
  const guardarArticulo = async (e) => {
    e.preventDefault();

    setMensaje("");
    setError("");

    const datos = {
      nombre: nombre.trim(),
      precio: Number(precio),
      idfabricante: Number(idfabricante)
    };

    if (
      !datos.nombre ||
      !datos.precio ||
      datos.precio <= 0 ||
      !datos.idfabricante
    ) {
      setError("Completa todos los campos con información válida.");
      return;
    }

    try {
      const url = idEditar ? `${API}/${idEditar}` : API;
      const metodo = idEditar ? "PUT" : "POST";

      const respuesta = await fetch(url, {
        method: metodo,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje ||
          resultado.message ||
          "No se pudo guardar el artículo."
        );
      }

      setMensaje(
        resultado.mensaje ||
        (idEditar
          ? "Artículo modificado correctamente."
          : "Artículo insertado correctamente.")
      );

      limpiarFormulario();
      await obtenerArticulos();

    } catch (err) {
      console.error("Error al guardar artículo:", err);
      setError(err.message);
    }
  };

  // PREPARAR MODIFICACION
  const editarArticulo = (articulo) => {
    setIdEditar(articulo.idarticulo);
    setNombre(articulo.nombre || "");
    setPrecio(articulo.precio ?? "");
    setIdfabricante(String(articulo.idfabricante || ""));

    setMensaje("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ELIMINAR ARTICULO
  const eliminarArticulo = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este artículo?"
    );

    if (!confirmar) return;

    setMensaje("");
    setError("");

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje ||
          resultado.message ||
          "No se pudo eliminar el artículo."
        );
      }

      setMensaje(
        resultado.mensaje || "Artículo eliminado correctamente."
      );

      if (idEditar === id) {
        limpiarFormulario();
      }

      await obtenerArticulos();

    } catch (err) {
      console.error("Error al eliminar artículo:", err);
      setError(err.message);
    }
  };

  // BUSCAR ARTICULOS POR ID, NOMBRE O FABRICANTE
  const buscarArticulos = (e) => {
    e.preventDefault();

    setBusqueda(textoBusqueda.trim().toLowerCase());
  };

  // LIMPIAR BUSQUEDA
  const limpiarBusqueda = () => {
    setTextoBusqueda("");
    setBusqueda("");
  };

  // OBTENER NOMBRE DEL FABRICANTE
  const nombreFabricante = (id) => {
    const fabricante = fabricantes.find(
      (f) => Number(f.idfabricante) === Number(id)
    );

    return fabricante ? fabricante.nombre : "Sin fabricante";
  };

  // FILTRAR ARTICULOS POR ID, NOMBRE O FABRICANTE
  const articulosFiltrados = articulos.filter((articulo) => {
    const idArticulo = String(articulo.idarticulo);
    const nombreArticulo = (articulo.nombre || "").toLowerCase();
    const fabricante = nombreFabricante(
      articulo.idfabricante
    ).toLowerCase();

    const valor = busqueda;

    if (!valor) return true;

    return (
      idArticulo === valor ||
      nombreArticulo.includes(valor) ||
      fabricante.includes(valor)
    );
  });

  // FORMATO DE PRECIO
  const formatoPrecio = (precio) => {
    return Number(precio).toLocaleString("es-MX", {
      style: "currency",
      currency: "MXN"
    });
  };

  return (
    <section id="articulos" className="crud crud-articulos">
      <div className="crud-contenido">

        {/* ENCABEZADO */}
        <div className="crud-header">
          <div>
            <span className="crud-etiqueta">
              PANEL ADMINISTRATIVO
            </span>

            <h1>Gestión de artículos</h1>

            <p>
              Registra, consulta, modifica y administra los productos
              de VINOS & TEQUILAS.
            </p>
          </div>

          <div className="crud-icono-principal">
            🍷
          </div>
        </div>

        {/* RESUMEN */}
        <div className="crud-resumen">

          <div className="crud-stat">
            <div className="crud-stat-icono">📦</div>
            <div>
              <span>Total de artículos</span>
              <strong>{articulos.length}</strong>
            </div>
          </div>

          <div className="crud-stat">
            <div className="crud-stat-icono">🏭</div>
            <div>
              <span>Fabricantes disponibles</span>
              <strong>{fabricantes.length}</strong>
            </div>
          </div>

          <div className="crud-stat">
            <div className="crud-stat-icono">💰</div>
            <div>
              <span>Precio promedio</span>
              <strong>
                {articulos.length
                  ? formatoPrecio(
                      articulos.reduce(
                        (total, articulo) =>
                          total + Number(articulo.precio || 0),
                        0
                      ) / articulos.length
                    )
                  : "$0.00"}
              </strong>
            </div>
          </div>

        </div>

        {/* MENSAJES */}
        {mensaje && (
          <div className="crud-mensaje crud-exito">
            <span>✓</span>
            {mensaje}
            <button type="button" onClick={() => setMensaje("")}>
              ×
            </button>
          </div>
        )}

        {error && (
          <div className="crud-mensaje crud-error">
            <span>!</span>
            {error}
            <button type="button" onClick={() => setError("")}>
              ×
            </button>
          </div>
        )}

        {/* FORMULARIO */}
        <div className="crud-panel">

          <div className="crud-panel-titulo">
            <div className="crud-panel-icono">
              {idEditar ? "✎" : "+"}
            </div>

            <div>
              <h2>
                {idEditar
                  ? "Modificar artículo"
                  : "Registrar nuevo artículo"}
              </h2>

              <p>
                Introduce los datos del artículo y selecciona su fabricante.
              </p>
            </div>
          </div>

          <form onSubmit={guardarArticulo}>
            <div className="crud-form">

              <div className="crud-campo">
                <label>Nombre del artículo</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Vino Tinto Reserva"
                  required
                />
              </div>

              <div className="crud-campo">
                <label>Precio (MXN)</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={precio}
                  onChange={(e) => setPrecio(e.target.value)}
                  placeholder="Ej. 420.00"
                  required
                />
              </div>

              <div className="crud-campo">
                <label>Fabricante</label>
                <select
                  value={idfabricante}
                  onChange={(e) => setIdfabricante(e.target.value)}
                  required
                >
                  <option value="">Selecciona un fabricante</option>

                  {fabricantes.map((fabricante) => (
                    <option
                      key={fabricante.idfabricante}
                      value={fabricante.idfabricante}
                    >
                      {fabricante.nombre}
                    </option>
                  ))}
                </select>

                {fabricantes.length === 0 && (
                  <small>
                    Primero registra fabricantes para poder asignarlos.
                  </small>
                )}
              </div>

            </div>

            {/* BOTONES */}
            <div className="crud-botones-form">

              <button
                type="submit"
                className="crud-btn-guardar"
                disabled={fabricantes.length === 0}
              >
                {idEditar
                  ? "✎ MODIFICAR ARTÍCULO"
                  : "+ INSERTAR ARTÍCULO"}
              </button>

              <button
                type="button"
                onClick={limpiarFormulario}
                className="crud-btn-limpiar"
              >
                ↻ LIMPIAR FORMULARIO
              </button>

            </div>
          </form>
        </div>

        {/* LISTADO */}
        <div className="crud-panel crud-lista">

          <div className="crud-lista-encabezado">
            <div>
              <span className="crud-etiqueta">
                INVENTARIO
              </span>

              <h2>Artículos registrados</h2>

              <p>
                Busca por ID, nombre o fabricante, modifica o elimina tus artículos.
              </p>
            </div>

            <div className="crud-contador">
              {articulosFiltrados.length} registros
            </div>
          </div>

          {/* BUSCADOR POR ID */}
          <form className="crud-busqueda" onSubmit={buscarArticulos}>
            <span>⌕</span>

            <input
              type="search"
              value={textoBusqueda}
              onChange={(e) => setTextoBusqueda(e.target.value)}
              placeholder="Ingresa ID del artículo, nombre o fabricante..."
            />

            <button type="submit">
              🔍 BUSCAR
            </button>

            <button
              type="button"
              onClick={limpiarBusqueda}
              className="crud-btn-limpiar"
            >
              LIMPIAR
            </button>
          </form>

          {/* TABLA */}
          <div className="crud-tabla-contenedor">
            <table className="crud-tabla">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Artículo</th>
                  <th>Precio</th>
                  <th>Fabricante</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {articulosFiltrados.map((articulo) => (
                  <tr key={articulo.idarticulo}>

                    <td>
                      <span className="crud-id">
                        #{articulo.idarticulo}
                      </span>
                    </td>

                    <td>
                      <div className="crud-nombre">
                        <div className="crud-avatar">
                          🍷
                        </div>

                        <strong>{articulo.nombre}</strong>
                      </div>
                    </td>

                    <td>
                      <strong className="crud-precio">
                        {formatoPrecio(articulo.precio)}
                      </strong>
                    </td>

                    <td>
                      🏭 {nombreFabricante(articulo.idfabricante)}
                    </td>

                    <td>
                      <div className="crud-acciones">

                        <button
                          type="button"
                          onClick={() => editarArticulo(articulo)}
                          className="crud-btn-editar"
                        >
                          ✎ MODIFICAR
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            eliminarArticulo(articulo.idarticulo)
                          }
                          className="crud-btn-eliminar"
                        >
                          🗑 ELIMINAR
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {articulosFiltrados.length === 0 && (
                  <tr>
                    <td colSpan="5" className="crud-vacio">
                      <div>
                        {cargando ? "⏳" : "📦"}
                      </div>

                      <strong>
                        {cargando
                          ? "Cargando artículos..."
                          : busqueda
                            ? "No se encontraron artículos"
                            : "No hay artículos registrados"}
                      </strong>

                      <p>
                        {busqueda
                          ? "Verifica el ID, nombre o fabricante e intenta nuevamente."
                          : "Cuando registres un artículo aparecerá aquí."}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          <div className="crud-pie">
            <span>✦ VINOS & TEQUILAS</span>
            <span>Administración de artículos · MySQL</span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Articulos;
