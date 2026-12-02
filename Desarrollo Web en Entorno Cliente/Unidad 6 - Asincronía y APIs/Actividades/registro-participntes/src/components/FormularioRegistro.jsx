import { useState } from "react"

const FormularioRegistro = ({ anadirParticipante, participanteEnEdicion, actualizarParticipante }) => {

  const enEdicion = Boolean(participanteEnEdicion);
  const [datos, setDatos] = useState({ //para capturar datos cuando cambien 
    nombre: participanteEnEdicion?.nombre ?? "", //si edicion vacio coje el "" (??) y si no existe (.?) sigue palante
    email: participanteEnEdicion?.email ?? ""
  })

  const [error, setError] = useState(null)//capturar si hay error

  const cambiar = (event) => { //cambiamos el estado de datos
    const { id, value } = event.target; //modifica el target para añadir datos
    setDatos((actuales) => ({
      ...actuales,
      [id]: value,
    }))
  }

  const envioDatos = (event) => {
    event.preventDefault(); //prevenimos que se refresque el formulario (ahora es dinamico)
    if (enEdicion) {
      actualizarParticipante(datos)
      return;
    }
    const mensaje = anadirParticipante({ //para recoger error
      // // id: 10,
      // nombre: document.querySelector("#nombre").value,
      // email: document.querySelector("#email").value,

      ...datos, //para añadir uno nuevo simplemente usamos el borrador de cambiar 
      comprobado: false,
    })
    setError(mensaje)
    if (!mensaje) setDatos({ //limpiar los datos (igual que el metodo limpiar formulario pero solo si no hay errores)
      nombre: "",
      email: "",
    })
  }

  return (
    <>
      <form onSubmit={envioDatos}>
        <label>Nombre:</label>
        <input type="text" id="nombre" onChange={cambiar} value={datos.nombre} /> {/*onChange para recoger cuando cambia*/}
        <label>Email:</label>
        <input type="email" id="email" onChange={cambiar} value={datos.email} />
        <button type="submit">Registrar</button> {/*eliminamos el onClick por el onSubmit en el form (funcia intro y boton )*/}
        {error && <h3 id="mensaje">{error}</h3>} {/*si error es false chill pero si es true pinta error*/}
      </form>
    </>
  )
}

export default FormularioRegistro;