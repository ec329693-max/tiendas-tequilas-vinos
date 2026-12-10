
import { useEffect, useState } from "react";

function Fabricantes() {
  const API = "http://localhost:3001/api/fabricantes";

  const [fabricantes, setFabricantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [fechaFundacion, setFechaFundacion] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  // CONSULTAR FABRICANTES
  const obtenerFabricantes = async () => {
    try {
      setCargando(true);

      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No fue posible consultar los fabricantes");
      }

      const datos = await respuesta.json();

      setFabricantes(datos);
      setError("");
    } catch (err) {
      setError(err.message);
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
    setMensaje("");
    setError("");
  };

  // REGISTRAR O ACTUALIZAR
  const guardarFabricante = async (e) => {
    e.preventDefault();

    setMensaje("");
    setError("");

    const datos = {
      nombre,
      pais,
      fecha_fundacion: fechaFundacion
    };

    try {
      const url = idEditar
        ? `${API}/${idEditar}`
        : API;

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
          resultado.message ||
          resultado.mensaje ||
          "No se pudo guardar el fabricante"
        );
      }

      setMensaje(
        resultado.mensaje ||
        "Fabricante guardado correctamente"
      );

      setNombre("");
      setPais("");
      setFechaFundacion("");
      setIdEditar(null);

      await obtenerFabricantes();

    } catch (err) {
      setError(err.message);
    }
  };

  // PREPARAR EDICIÓN
  const editarFabricante = (fabricante) => {
    setIdEditar(fabricante.idfabricante);
    setNombre(fabricante.nombre);
    setPais(fabricante.pais);

    setFechaFundacion(
      fabricante.fecha_fundacion
        ? String(fabricante.fecha_fundacion).slice(0, 10)
        : ""
    );

    setMensaje("");
    setError("");

    document.getElementById("fabricantes")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  // ELIMINAR FABRICANTE
  const eliminarFabricante = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este fabricante?"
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
          resultado.message ||
          resultado.mensaje ||
          "No se pudo eliminar el fabricante"
        );
      }

      setMensaje(
        resultado.mensaje ||
        "Fabricante eliminado correctamente"
      );

      await obtenerFabricantes();

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section
      id="fabricantes"
      className="min-h-screen scroll-mt-40 p-6 md:p-10 bg-slate-100"
    >
      <div className="max-w-6xl mx-auto">

        {/* ENCABEZADO */}
        <div className="mb-8">
          <span className="text-blue-700 font-bold uppercase tracking-widest text-sm">
            Administración
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mt-2">
            CRUD DE FABRICANTES
          </h2>

          <p className="text-slate-600 mt-3">
            Administra los fabricantes de MI TIENDA CECYTEM.
          </p>
        </div>

        {/* FORMULARIO */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border border-slate-200">

          <h3 className="text-xl font-bold text-slate-800 mb-6">
            {idEditar
              ? "✏️ Actualizar fabricante"
              : "➕ Registrar fabricante"}
          </h3>

          <form onSubmit={guardarFabricante}>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {/* NOMBRE */}
              <div>
                <label className="block text-slate-700 font-semibold mb-2">
                  Nombre del fabricante
                </label>

                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. HP"
                  required
                  className="w-full border border-slate-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* PAÍS */}
              <div>
                <label className="block text-slate-700 font-semibold mb-2">
                  País
                </label>

                <input
                  type="text"
                  value={pais}
                  onChange={(e) => setPais(e.target.value)}
                  placeholder="Ej. Estados Unidos"
                  required
                  className="w-full border border-slate-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* FECHA */}
              <div>
                <label className="block text-slate-700 font-semibold mb-2">
                  Fecha de fundación
                </label>

                <input
                  type="date"
                  value={fechaFundacion}
                  onChange={(e) => setFechaFundacion(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

            </div>

            {/* BOTONES */}
            <div className="flex flex-wrap gap-3 mt-7">

              <button
                type="submit"
                className="bg-blue-700 hover:bg-blue-800 text-white px-7 py-3 rounded-xl font-bold transition"
              >
                {idEditar
                  ? "Actualizar fabricante"
                  : "Guardar fabricante"}
              </button>

              <button
                type="button"
                onClick={limpiarFormulario}
                className="bg-slate-600 hover:bg-slate-700 text-white px-7 py-3 rounded-xl font-bold transition"
              >
                Limpiar
              </button>

            </div>

          </form>
        </div>

        {/* MENSAJE DE ÉXITO */}
        {mensaje && (
          <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-xl mb-5">
            ✓ {mensaje}
          </div>
        )}

        {/* MENSAJE DE ERROR */}
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-800 p-4 rounded-xl mb-5">
            ⚠ {error}
          </div>
        )}

        {/* TABLA */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-200">

          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

            <div>
              <h3 className="text-xl font-bold text-slate-800">
                Lista de fabricantes
              </h3>

              <p className="text-slate-500 text-sm mt-1">
                Fabricantes registrados en la base de datos.
              </p>
            </div>

            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-bold">
              Total: {fabricantes.length}
            </span>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left border-collapse">

              <thead>
                <tr className="bg-slate-800 text-white">
                  <th className="p-4">ID</th>
                  <th className="p-4">Fabricante</th>
                  <th className="p-4">País</th>
                  <th className="p-4">Fecha de fundación</th>
                  <th className="p-4">Acciones</th>
                </tr>
              </thead>

              <tbody>

                {fabricantes.map((fabricante) => (

                  <tr
                    key={fabricante.idfabricante}
                    className="border-b border-slate-200 hover:bg-blue-50 transition"
                  >

                    <td className="p-4 font-semibold">
                      {fabricante.idfabricante}
                    </td>

                    <td className="p-4 font-bold text-slate-800">
                      {fabricante.nombre}
                    </td>

                    <td className="p-4 text-slate-600">
                      {fabricante.pais}
                    </td>

                    <td className="p-4 text-slate-600">
                      {fabricante.fecha_fundacion
                        ? String(fabricante.fecha_fundacion).slice(0, 10)
                        : "No disponible"}
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">

                        <button
                          type="button"
                          onClick={() => editarFabricante(fabricante)}
                          className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold transition"
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            eliminarFabricante(fabricante.idfabricante)
                          }
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition"
                        >
                          Eliminar
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}

                {fabricantes.length === 0 && !cargando && (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center p-8 text-slate-500"
                    >
                      No hay fabricantes registrados.
                    </td>
                  </tr>
                )}

                {cargando && (
                  <tr>
                    <td colSpan="5" className="text-center p-8 text-blue-700">
                      Cargando fabricantes...
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Fabricantes;
