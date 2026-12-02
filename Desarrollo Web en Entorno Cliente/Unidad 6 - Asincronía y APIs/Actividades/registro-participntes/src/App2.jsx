import { useState } from "react"
import { Cabecera } from "./components/Cabecera"
import Contador from "./components/Contador"
import FormularioRegistro from "./components/FormularioRegistro"
import ListaParticipantes2 from "./components/ListaParticipantes2"
import { participantes2, comprobarParticipante } from "./js/participantes2"
import FiltrosParticipantes from "./components/FiltroParticipantes"
import { listarUsuarios, insertaUsuario } from "./js/conexion"

const App2 = () => {
    const [listadoParticipantes, setListadoParticipantes] = useState(participantes2);
    const [textoBuscado, setTextoBuscado] = useState("");
    const [filtro, setFiltro] = useState("");
    const [orden, setOrden] = useState("");

    const [idEnEdicion, setIdEnEdicion] = useState(null); //para editar 
    const iniciarEdicion = (id) => setIdEnEdicion(id)  //meter en el estado el id que quiero editar 
    const participanteEnEdicion = listadoParticipantes.find(p => p.id === idEnEdicion)

    //TEMA 6
    const [idComprobado, setIdComprobado] = useState(null);
    const [errorComprobacion, setErrorComprobacion] = useState("");

    listarUsuarios();
    insertaUsuario({
        nombre: "Antonio",
        email: "aaa@a.es",
        comprobado: true
    });

    const listaParticipantesComprobados =
        listadoParticipantes.filter(
            participante => participante.comprobado
        );

    const participantesVisibles = listadoParticipantes
        .filter(
            p => p.nombre.toLowerCase().includes(textoBuscado)
                || p.email.toLowerCase().includes(textoBuscado)
        )
        .filter(
            participante => {
                if (filtro === "true") {
                    return participante.comprobado;
                }

                if (filtro === "false") {
                    return !participante.comprobado;
                }

                return true;
            }
        )

    if (orden) {
        if (orden === "asc") {
            participantesVisibles.sort(
                (a, b) =>
                    a.nombre.localeCompare(b.nombre, "es")
            )
        } else {
            participantesVisibles.sort(
                (a, b) =>
                    b.nombre.localeCompare(a.nombre, "es")
            )
        }
    }

    const anadirParticipante = (nuevo) => {
        // listadoParticipantes.push(nuevo);
        //Comprobamos que no hay otro usuario con el mismo email

        //normalizamos nombre y email 
        const nombre = nuevo.nombre.trim();
        const email = nuevo.email.trim().toLowerCase();

        //controlamos que los campos no esten vacios 
        if (!nombre) return "Error nombre vacio "
        if (!email) return "Error email vacio "
        if (compruebaMail(email)) return "Error email repetido "

        // if (!compruebaMail(nuevo.email.trim().toLowerCase())) { //con los if de arriba esto ya no es necesario 
        const participante = {
            id: calculaID() + 1,
            ...nuevo
        }

        setListadoParticipantes(listadoParticipantes => [
            ...listadoParticipantes,
            participante
        ])
        //Limpiamos Formulario
        //     limpiarFormulario();
        //     document.querySelector("#nombre").focus();
        //  } else {
        //     //Mensaje de error si se repite el email
        //     document.querySelector("#mensaje").innerHTML = "ERROR. Email repetido";
        // }
        return "" //aparece esto en caso de que no haya errores

    }

    const actualizarParticipante = (datos) => { //copiamos de añadir participante eliminando calculaId, cambiamos compruebaMail y set
        const nombre = datos.nombre.trim();
        const email = datos.email.trim().toLowerCase();

        if (!nombre) return "Error nombre vacio "
        if (!email) return "Error email vacio "
        if (compruebaMail(email, idEnEdicion)) return "Error email repetido "

        setListadoParticipantes(
            (actuales) => actuales.map(p => {
                if (p.id === idEnEdicion) {
                    return {
                        ...p, nombre, email
                    }
                } else {
                    return p
                }
            })
        )
        return ""
    }

    const compruebaMail = (email, idEnEdicion = null) => { //si le llega bien guay y si por defecto null
        return listadoParticipantes.some(
            p => p.email.trim().toLowerCase() === email && p.id !== idEnEdicion
        )
    }

    // const limpiarFormulario = () => {
    //     document.querySelector("#nombre").value = "";
    //     document.querySelector("#email").value = "";
    //     document.querySelector("#mensaje").innerHTML = ""
    // }

    const calculaID = () => {
        return listadoParticipantes.reduce(
            (max, p) => Math.max(p.id, max), 0
        )
    }

    const eliminarParticipante = (id) => {
        setListadoParticipantes(
            listadoParticipantes =>
                listadoParticipantes.filter(
                    participante => participante.id !== id
                )
        )
    }

    //TEMA 6
    const cambiarComprobado = async (id) => {
        setIdComprobado(id);
        setErrorComprobacion("");
        try {
            const idComprobado = await comprobarParticipante(id);
            setListadoParticipantes(
                actuales =>
                    actuales.map(
                        p => p.id === idComprobado ?
                            {
                                ...p,
                                comprobado: !p.comprobado
                            }
                            : p
                    )
            )
        } catch (error) {
            setErrorComprobacion(error.message)
        } finally {
            setIdComprobado(null)
        }
    }

    /*
    const cambiarComprobado = (id) => {
        setListadoParticipantes(
            actuales =>
                actuales.map(
                    p => p.id === id ?
                        {
                            ...p,
                            comprobado: !p.comprobado
                        } :
                        p
                )
        )
    }
    */
    const eliminarTodos = () => {
        setListadoParticipantes([]);
    }

    const todosComprobados = () => {
        setListadoParticipantes(
            actuales =>
                actuales.map(
                    p => ({
                        ...p,
                        comprobado: true,
                    })
                )
        )
    }

    const buscar = (event) => {
        const texto = event.target.value.toLowerCase().trim();
        setTextoBuscado(texto);
    }

    const filtrar = (event) => {
        setFiltro(event.target.value)
    }

    const ordenar = (event) => {
        setOrden(event.target.value);
    }


    const quitarFiltros = () => {
        setTextoBuscado("");
        setFiltro("");
        setOrden("");
    }


    //Tema 6
    const respuesta = comprobarParticipante(1)
    console.log(respuesta)

    const probarComprobacion = async id => { //prepara la funcion de que algo va a ser asincrono(minimo un await)
        console.log("Comprobado participante..."); //sale primero 
        try {
            const idComprobado = await comprobarParticipante(id); //le dice al codigo esperate a que lo que sea se resulva si no catch 
            console.log("Participante comprobado:", idComprobado); //sale tercero
        } catch (error) {
            console.log("Ha ocurrido un error:", error.message);
        } finally { // se ejecuta siempre al terminar (opcional)
            console.log("Fin de la comprobacion")//sale cuarto 
        }
    }

    probarComprobacion(1)
    console.log("El programa continua ") //sale segundo 

    // console.log(listadoParticipantes);
    return (
        <>
            <Cabecera />
            <p>El id en edicion es : {idEnEdicion}</p> {/*para probar cuando pulso en editar si se edita el id que quiero */}
            <FormularioRegistro
                key={idEnEdicion ? `edicion-${idEnEdicion}` : "alta"} //hay que poner una key para que sepa cual editar 
                anadirParticipante={anadirParticipante}
                participanteEnEdicion={participanteEnEdicion}
                actualizarParticipante={actualizarParticipante} />
            <Contador total={listadoParticipantes.length} />
            <FiltrosParticipantes textoBuscado={textoBuscado} buscar={buscar} filtrar={filtrar} ordenar={ordenar} quitarFiltros={quitarFiltros} />
            <ListaParticipantes2
                participantes={participantesVisibles}
                titulo="Lista de Participantes"
                eliminarParticipante={eliminarParticipante}
                cambiarComprobado={cambiarComprobado}
                eliminarTodos={eliminarTodos}
                todosComprobados={todosComprobados}
                iniciarEdicion={iniciarEdicion}
                idComprobado={idComprobado}
            />
            <ListaParticipantes2
                participantes={listaParticipantesComprobados}
                titulo="Lista de Participantes Comprobados"
            />

        </>
    )
}

export default App2

