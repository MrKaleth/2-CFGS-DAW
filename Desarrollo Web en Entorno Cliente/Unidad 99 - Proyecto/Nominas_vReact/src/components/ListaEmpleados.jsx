import { Empleado } from "./Empleado"

const ListaEmpleados = ({ empleados = [], cargando, error }) => {
    return (
        <>
            <h3>Listado de Empleados</h3>
            {
                cargando ? <p>Cargando…</p> :
                    error ? <p>Error de consulta: {error}</p> :
                        (empleados.length === 0) ? <p>No hay empleados</p> :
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