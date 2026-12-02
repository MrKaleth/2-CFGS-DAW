
export const Participante = ({ participante, eliminarParticipante, cambiarComprobado, iniciarEdicio, idComprobado }) => {


  return (
    <>
      <li>
        {participante.nombre} - {participante.email} -
        {
          participante.comprobado ? " Confirmado" : " Pendiente"
        }
        {iniciarEdicio &&
          <button onClick={() => iniciarEdicio(participante.id)}>Editar</button>
        }

        { /*
       {cambiarComprobado &&
          <button onClick={() => cambiarComprobado(participante.id)}>{participante.comprobado ? "Pasar a comprobar" : "Comprobado"}
          </button>
        }
        */}
        {/*Tema 6*/}
        <button onClick={() => cambiarComprobado(participante.id)}>{idComprobado === participante.id ? "Comprobando..." : participante.comprobado ? "Pasar a comprobado" : "Comprobado"}</button>

        {eliminarParticipante &&
          <button onClick={() => eliminarParticipante(participante.id)}>
            Eliminar
          </button>}
      </li>
    </>
  )
}
