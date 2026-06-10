export const crearColumnasCategorias = ({
  idEditando,
  tituloEditado,
  setTituloEditado,
  empezarEdicion,
  guardarEdicion,
  eliminar
}) => {
  return [
    {
      name: "Title",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="text"
            value={tituloEditado}
            onChange={(e) => setTituloEditado(e.target.value)}
          />
        ) : (
          row.categoryName
        ),
      sortable: true,
    },

    {
      name: "Acciones",
      cell: (row) => {
        const enEdicion = idEditando === row.id;
        // Si editando ESTE row
        if (enEdicion) {
          return <button onClick={() => guardarEdicion(row)}>Guardar</button>;
        }

        // Si NO hay edición activa (mostrar todo)
        if (idEditando === null) {
          return (
            <>
              <button onClick={() => empezarEdicion(row)}>Editar</button>

              <button onClick={() => eliminar(row.id)}>Eliminar</button>
            </>
          );
        }
        //  Si hay edición pero este NO es el row editado
        return null;
      },
    },
  ];
};
