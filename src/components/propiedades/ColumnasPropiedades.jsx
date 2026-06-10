import TablaImagen from "./TablaImagen.jsx";

export const crearColumnasPropiedades = ({
  idEditando,
  tituloEditado,
  setTituloEditado,
  descripcionEditado,
  setDescripcionEditado,
  price_by_nightEditado,
  setPrice_by_nightEditado,
  roomsEditado,
  setRoomsEditado,
  bathroomsEditado,
  setBathroomsEditado,
  cityEditado,
  setCityEditado,
  zoneEditado,
  setZoneEditado,
  addressEditado,
  setAddressEditado,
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
          row.title
        ),
      sortable: true,
    },
    {
      name: "Descripcion",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="text"
            value={descripcionEditado}
            onChange={(e) => setDescripcionEditado(e.target.value)}
          />
        ) : (
          row?.description
        ),
    },
    {
      name: "Precio/noche",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="number"
            value={price_by_nightEditado}
            onChange={(e) => setPrice_by_nightEditado(e.target.value)}
          />
        ) : (
          row?.price_by_night
        ),
        sortable: true,
    },
    {
      name: "Habitaciones",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="number"
            value={roomsEditado}
            onChange={(e) => setRoomsEditado(e.target.value)}
          />
        ) : (
          row?.rooms
        ),
        sortable: true,
    },
    {
      name: "Baños",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="number"
            value={bathroomsEditado}
            onChange={(e) => setBathroomsEditado(e.target.value)}
          />
        ) : (
          row?.bathrooms
        ),
        sortable: true,
    },
    {
      name: "Categoria",
      cell: (row) =>
        (
          row?.categoryId?.categoryName
        ),
        sortable: true,
    },
    {
      name: "Ciudad",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="text"
            value={cityEditado}
            onChange={(e) => setCityEditado(e.target.value)}
          />
        ) : (
          row?.location?.city
        ),
        sortable: true,
    },
    {
      name: "Zona",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="text"
            value={zoneEditado}
            onChange={(e) => setZoneEditado(e.target.value)}
          />
        ) : (
          row?.location?.zone
        ),
        sortable: true,
    },
    {
      name: "Direccion",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="text"
            value={addressEditado}
            onChange={(e) => setAddressEditado(e.target.value)}
          />
        ) : (
          row?.location?.address
        ),
        sortable: true,
    },
    {
      name: "Contacto",
      cell: (row) =>
        (
          row?.userId?.email
        ),
        sortable: true,
    },
    {
      name: "Imagen",
      cell: (row) => <TablaImagen row={row} />,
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
