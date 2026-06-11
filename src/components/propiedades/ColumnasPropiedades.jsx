import TablaImagen from "./TablaImagen.jsx";
import SubirImagen from "../SubirImagen.jsx";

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
  categorias,
  categoriaSeleccionada,
  setCategoriaSeleccionada,
  empezarEdicion,
  guardarEdicion,
  eliminar,
  imagen,
  setImagen,
  subirImagenKey,
  subiendoImagen, 
  setSubiendoImagen
}) => {
  return [
    {
      name: "Title",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="text"
            required
            minLength={3}
            maxLength={100}
            value={tituloEditado}
            onChange={(e) => setTituloEditado(e.target.value)}
          />
        ) : (
          row.title
      ),
      selector: row => row.title,
      sortable: true,
    },
    {
      name: "Descripcion",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            as="textarea"
            rows={2}
            required
            minLength={10}
            maxLength={500}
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
            required
            value={price_by_nightEditado}
            onChange={(e) => setPrice_by_nightEditado(e.target.value)}
          />
        ) : (
          row?.price_by_night
        ),
        selector: row => row?.price_by_night,
        sortable: true,
    },
    {
      name: "Habitaciones",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="number"
            required
            value={roomsEditado}
            onChange={(e) => setRoomsEditado(e.target.value)}
          />
        ) : (
          row?.rooms
        ),
    },
    {
      name: "Baños",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="number"
            required
            value={bathroomsEditado}
            onChange={(e) => setBathroomsEditado(e.target.value)}
          />
        ) : (
          row?.bathrooms
        ),
    },
    {
      name: "Categoria",
      cell: (row) =>
        idEditando === row.id ? (
          <select 
              required 
              value={categoriaSeleccionada}
              onChange={(e) => setCategoriaSeleccionada(e.target.value)}>
              {categorias.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.categoryName}
                </option>
              ))}
            </select>
        ) : (
          row?.categoryId?.categoryName
        )
    },
    {
      name: "Ciudad",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="text"
            required
            value={cityEditado}
            onChange={(e) => setCityEditado(e.target.value)}
          />
        ) : (
          row?.location?.city
        )
    },
    {
      name: "Zona",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="text"
            required
            value={zoneEditado}
            onChange={(e) => setZoneEditado(e.target.value)}
          />
        ) : (
          row?.location?.zone
        ),
        selector: row => row?.location?.zone,
        sortable: true,
    },
    {
      name: "Direccion",
      cell: (row) =>
        idEditando === row.id ? (
          <input
            type="text"
            required
            value={addressEditado}
            onChange={(e) => setAddressEditado(e.target.value)}
          />
        ) : (
          row?.location?.address
        ),
    },
    {
      name: "Contacto",
      cell: (row) =>
        (
          row?.userId?.email
        ),
        selector: row => row?.userId?.email,
        sortable: true,
    },
    {
      name: "Imagen",
      cell: (row) => 
        idEditando === row.id ? (
            <SubirImagen 
              key={subirImagenKey}  
              onImageUploaded={setImagen} 
              setSubiendoImagen={setSubiendoImagen} />
          ) : (
            <TablaImagen row={row} />
          )
    },
    { 
      name: "Acciones",
      cell: (row) => {
        const enEdicion = idEditando === row.id;
        // Si editando ESTE row
        if (enEdicion) {
          return <button disabled={subiendoImagen} onClick={() => guardarEdicion(row)}>Guardar</button>;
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
