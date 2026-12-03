import { useState } from "react"
import { Cabecera } from "./components/Cabecera"
import ListaEmpleados from "./components/ListaEmpleados"
import { listarEmpleados } from "./js/conexion"

const App = () => {
  const [empleados, setEmpleados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const cargarDatos = async () => {
    setCargando(true);
    setError("");
    try {
      const datos = await listarEmpleados();
      setEmpleados(datos);
    } catch (err) {
      setError(err.message);
      setEmpleados([]);
    } finally {
      setCargando(false);
    }
  }

  return (
    <>
      <Cabecera />
      <button onClick={cargarDatos} disabled={cargando}>
        {cargando ? "Cargando…" : "Cargar datos"}
      </button>
      <ListaEmpleados
        empleados={empleados}
        cargando={cargando}
        error={error}
      />
    </>
  )
}

export default App