import { useEffect, useState } from "react"
import { Cabecera } from "./components/Cabecera"
import { FiltroCategoria } from "./components/FiltroCategoria"
import ListaEmpleados from "./components/ListaEmpleados"
import { listarEmpleados } from "./js/conexion"

const App = () => {
  const [empleados, setEmpleados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [categoria, setCategoria] = useState("");

  useEffect(() => {
    let ignorar = false;
    setCargando(true);
    setError("");

    const cargarDatos = async () => {
      try {
        const datos = await listarEmpleados();
        if (!ignorar) {
          setEmpleados(datos);
        }
      } catch (err) {
        if (!ignorar) {
          setError(err.message);
          setEmpleados([]);
        }
      } finally {
        if (!ignorar) {
          setCargando(false);
        }
      }
    };

    cargarDatos();

    return () => {
      ignorar = true;
    };
  }, []);

  const cambiarCategoria = (event) => {
    setCategoria(event.target.value);
  };

  const empleadosVisibles = categoria === ""
    ? empleados
    : empleados.filter(emp => emp.categoria === Number(categoria));

  return (
    <>
      <Cabecera />
      <FiltroCategoria
        categoriaSeleccionada={categoria}
        cambiarCategoria={cambiarCategoria}
      />
      <ListaEmpleados
        empleados={empleadosVisibles}
        totalEmpleados={empleados.length}
        cargando={cargando}
        error={error}
      />
    </>
  )
}

export default App