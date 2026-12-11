import { Link, useParams } from "react-router";

const FichaEmpleado = ({ empleados = [], cargando, error }) => {
    const { dni } = useParams();
    const empleado = empleados.find((emp) => String(emp.dni) === dni);

    return (
        <>
            <h3>Ficha del Empleado</h3>
            {
                cargando ? <p>Cargando ficha…</p> :
                    error ? <p>Error de consulta: {error}</p> :
                        !empleado ? <p>No se ha encontrado ningún empleado con DNI {dni}.</p> :
                            <>
                                <p><strong>DNI:</strong> {empleado.dni}</p>
                                <p><strong>Nombre:</strong> {empleado.nombre}</p>
                                <p><strong>Categoría:</strong> {empleado.categoria}</p>
                            </>
            }
            <Link to="/empleados">Volver al listado</Link>
        </>
    );
};

export default FichaEmpleado;