import React from 'react'

export const FiltroCategoria = ({ categoriaSeleccionada, cambiarCategoria }) => {
    const categorias = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    return (
        <>
            <label htmlFor="filtroCategoria">Filtrar por categoría: </label>
            <select
                id="filtroCategoria"
                value={categoriaSeleccionada}
                onChange={cambiarCategoria}
            >
                <option value="">Todas</option>
                {categorias.map(cat => (
                    <option key={cat} value={cat}>
                        Categoría {cat}
                    </option>
                ))}
            </select>

        </>
    )
}
