import { Empleado } from "./Empleado"

const ListaEmpleados = ({ empleados = [], totalEmpleados = 0, cargando, error }) => {
    return (
        <>
            <h3>Listado de Empleados</h3>
            {
                cargando ? <p>Cargando empleados…</p> :
                    error ? <p>Error de consulta: {error}</p> :
                        (totalEmpleados === 0) ? <p>No hay empleados registrados</p> :
                            (empleados.length === 0) ? <p>No hay empleados en esta categoría</p> :
                                <ul>
                                    {empleados.map(
                                        empleado =>
                                            <Empleado
                                                key={empleado.dni}
                                                empleado={empleado}
                                            />
                                    )}
                                </ul>
            }
        </>
    )
}

export default ListaEmpleados