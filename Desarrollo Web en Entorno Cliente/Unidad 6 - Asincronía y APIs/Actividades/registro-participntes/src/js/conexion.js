export const listarUsuarios = async () => {
    try {
        const respuesta = await fetch("http://localhost:3000/usuarios");
        if (!respuesta.ok) throw (new Error("Error http: " + respuesta.status));
        const usuarios = await respuesta.json();
        console.log(usuarios);

    } catch (error) {
        console.error(error.message);

    }
}

export const insertaUsuario = async (participante) => {
    try {
        const respuesta = await fetch("http://localhost:3000/usuarios",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(participante)
            });

        if (!respuesta.ok) throw (new Error("Error http: " + respuesta.status));

        const nuevoUsuario = await respuesta.json();
        console.log("Usuario creado: " + nuevoUsuario);

    } catch (error) {
        console.error(error.message);
    }
}