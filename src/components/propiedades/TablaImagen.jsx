const TablaImagen = ({ row }) => {
  if (!row.imageUrl) {
    return "Sin imagen";
  }

  return (
    <img
      src={row.imageUrl}
      alt={`Imagen de ${row.title}`}
      className="tabla-imagen-tarea"
    />
  );
};

export default TablaImagen;