const TablaImagen = ({ row }) => {
  if (!row.imageUrl) {
    return "Sin imagen";
  }

  return (
    <div style={{ marginTop: "16px" }}>
      <img
        src={row.imageUrl}
        alt={`Imagen de ${row.title}`}
        className="tabla-imagen-tarea img-fluid"
        style={{ width: "200px", borderRadius: "8px"}}
      />
    </div>
  );
};

export default TablaImagen;


       