
import { useEffect, useState } from "react";

function Fabricantes() {
  const API = "http://localhost:3000/api/fabricantes";

  const [fabricantes, setFabricantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [fechaFundacion, setFechaFundacion] = useState("");
  const [idEditar, setIdEditar] = useState(null);

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  // BUSQUEDA POR ID, NOMBRE O PAIS
  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [busqueda, setBusqueda] = useState("");

  // CONSULTAR FABRICANTES
  const obtenerFabricantes = async () => {
    try {
      setCargando(true);
      setError("");

      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No fue posible consultar los fabricantes");
      }

      const datos = await respuesta.json();

      if (!Array.isArray(datos)) {
        throw new Error("La respuesta del servidor no es válida");
      }

      setFabricantes(datos);

    } catch (err) {
      console.error(err);
      setError(err.message || "Error de conexión con el servidor");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerFabricantes();
  }, []);

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setPais("");
    setFechaFundacion("");
    setIdEditar(null);
  };

  // INSERTAR O MODIFICAR FABRICANTE
  const guardarFabricante = async (e) => {
    e.preventDefault();

    setMensaje("");
    setError("");

    const datos = {
      nombre: nombre.trim(),
      pais: pais.trim(),
      fecha_fundacion: fechaFundacion
    };

    if (!datos.nombre || !datos.pais || !datos.fecha_fundacion) {
      setError("Completa todos los campos.");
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
          "No se pudo guardar el fabricante"
        );
      }

      setMensaje(
        resultado.mensaje ||
        (idEditar
          ? "Fabricante modificado correctamente."
          : "Fabricante insertado correctamente.")
      );

      limpiarFormulario();
      await obtenerFabricantes();

    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  // CARGAR FABRICANTE PARA MODIFICAR
  const editarFabricante = (fabricante) => {
    setIdEditar(fabricante.idfabricante);
    setNombre(fabricante.nombre || "");
    setPais(fabricante.pais || "");

    setFechaFundacion(
      fabricante.fecha_fundacion
        ? String(fabricante.fecha_fundacion).slice(0, 10)
        : ""
    );

    setMensaje("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ELIMINAR FABRICANTE
  const eliminarFabricante = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este fabricante? Si tiene artículos asociados, la base de datos puede impedir su eliminación."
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
          "No se pudo eliminar el fabricante"
        );
      }

      setMensaje(
        resultado.mensaje || "Fabricante eliminado correctamente."
      );

      if (idEditar === id) {
        limpiarFormulario();
      }

      await obtenerFabricantes();

    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  // BUSCAR FABRICANTES
  const buscarFabricantes = (e) => {
    e.preventDefault();

    setBusqueda(textoBusqueda.trim());
  };

  // LIMPIAR BUSQUEDA
  const limpiarBusqueda = () => {
    setTextoBusqueda("");
    setBusqueda("");
  };

  // FILTRAR POR ID, NOMBRE O PAIS
  const fabricantesFiltrados = fabricantes.filter((fabricante) => {
    const id = String(fabricante.idfabricante);
    const nombreFabricante = (fabricante.nombre || "").toLowerCase();
    const paisFabricante = (fabricante.pais || "").toLowerCase();

    const valor = busqueda.toLowerCase();

    if (!valor) return true;

    return (
      id === valor ||
      nombreFabricante.includes(valor) ||
      paisFabricante.includes(valor)
    );
  });

  return (
    <section id="fabricantes" className="crud">
      <div className="crud-contenido">

        {/* ENCABEZADO */}
        <div className="crud-header">
          <div>
            <span className="crud-etiqueta">
              PANEL ADMINISTRATIVO
            </span>

            <h1>Gestión de fabricantes</h1>

            <p>
              Administra y organiza los fabricantes de tu tienda
              VINOS & TEQUILAS.
            </p>
          </div>

          <div className="crud-icono-principal">
            🏭
          </div>
        </div>

        {/* TARJETAS DE RESUMEN */}
        <div className="crud-resumen">

          <div className="crud-stat">
            <div className="crud-stat-icono">🏢</div>
            <div>
              <span>Total de fabricantes</span>
              <strong>{fabricantes.length}</strong>
            </div>
          </div>

          <div className="crud-stat">
            <div className="crud-stat-icono">🌎</div>
            <div>
              <span>Países registrados</span>
              <strong>
                {new Set(
                  fabricantes.map((f) =>
                    (f.pais || "").toLowerCase()
                  )
                ).size}
              </strong>
            </div>
          </div>

          <div className="crud-stat">
            <div className="crud-stat-icono">🗄️</div>
            <div>
              <span>Base de datos</span>
              <strong className="crud-mysql">MySQL</strong>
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
                  ? "Modificar fabricante"
                  : "Registrar nuevo fabricante"}
              </h2>

              <p>
                Completa los siguientes campos para administrar
                tus fabricantes.
              </p>
            </div>
          </div>

          <form onSubmit={guardarFabricante}>
            <div className="crud-form">

              <div className="crud-campo">
                <label>Nombre del fabricante</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Casa Cuervo"
                  required
                />
              </div>

              <div className="crud-campo">
                <label>País de origen</label>
                <input
                  type="text"
                  value={pais}
                  onChange={(e) => setPais(e.target.value)}
                  placeholder="Ej. México"
                  required
                />
              </div>

              <div className="crud-campo">
                <label>Fecha de fundación</label>
                <input
                  type="date"
                  value={fechaFundacion}
                  onChange={(e) => setFechaFundacion(e.target.value)}
                  required
                />
              </div>

            </div>

            {/* BOTONES */}
            <div className="crud-botones-form">

              <button
                type="submit"
                className="crud-btn-guardar"
              >
                {idEditar
                  ? "✎ MODIFICAR FABRICANTE"
                  : "+ INSERTAR FABRICANTE"}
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

        {/* TABLA */}
        <div className="crud-panel crud-lista">

          <div className="crud-lista-encabezado">
            <div>
              <span className="crud-etiqueta">
                REGISTROS
              </span>

              <h2>Fabricantes registrados</h2>

              <p>
                Busca por ID, nombre o país, modifica o elimina tus fabricantes.
              </p>
            </div>

            <div className="crud-contador">
              {fabricantesFiltrados.length} registros
            </div>
          </div>

          {/* BUSCADOR POR ID, NOMBRE O PAIS */}
          <form className="crud-busqueda" onSubmit={buscarFabricantes}>
            <span>⌕</span>

            <input
              type="search"
              value={textoBusqueda}
              onChange={(e) => setTextoBusqueda(e.target.value)}
              placeholder="Ingresa ID, nombre o país..."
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

          {/* TABLA DE DATOS */}
          <div className="crud-tabla-contenedor">
            <table className="crud-tabla">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Fabricante</th>
                  <th>País</th>
                  <th>Fecha de fundación</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {fabricantesFiltrados.map((fabricante) => (
                  <tr key={fabricante.idfabricante}>

                    <td>
                      <span className="crud-id">
                        #{fabricante.idfabricante}
                      </span>
                    </td>

                    <td>
                      <div className="crud-nombre">
                        <div className="crud-avatar">
                          {(fabricante.nombre || "?")
                            .charAt(0).toUpperCase()}
                        </div>

                        <strong>{fabricante.nombre}</strong>
                      </div>
                    </td>

                    <td>🌎 {fabricante.pais}</td>

                    <td>
                      {fabricante.fecha_fundacion
                        ? String(fabricante.fecha_fundacion).slice(0, 10)
                        : "Sin fecha"}
                    </td>

                    <td>
                      <span className="crud-estado">
                        ● Registrado
                      </span>
                    </td>

                    <td>
                      <div className="crud-acciones">

                        <button
                          type="button"
                          onClick={() => editarFabricante(fabricante)}
                          className="crud-btn-editar"
                        >
                          ✎ MODIFICAR
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            eliminarFabricante(fabricante.idfabricante)
                          }
                          className="crud-btn-eliminar"
                        >
                          🗑 ELIMINAR
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {fabricantesFiltrados.length === 0 && (
                  <tr>
                    <td colSpan="6" className="crud-vacio">
                      <div>
                        {cargando ? "⏳" : "📂"}
                      </div>

                      <strong>
                        {cargando
                          ? "Cargando fabricantes..."
                          : busqueda
                            ? "No se encontraron resultados"
                            : "No hay fabricantes registrados"}
                      </strong>

                      <p>
                        {busqueda
                          ? "Verifica el ID, nombre o país e intenta nuevamente."
                          : "Cuando registres un fabricante aparecerá aquí."}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          <div className="crud-pie">
            <span>✦ VINOS & TEQUILAS</span>
            <span>
              Administración de fabricantes · MySQL
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Fabricantes;
