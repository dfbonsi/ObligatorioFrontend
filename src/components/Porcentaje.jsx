import { useSelector } from "react-redux";

const Porcentaje = () => {
  const usuario = useSelector((state) => state.usuarioSlice);
  const propiedades = useSelector((state) => state.propiedadesSlice);

  const cantidadPropiedades = propiedades.filter(
    (d) => d.userId?.email === usuario.email
  ).length;

  if (usuario.plan === "premium") {
    return (
      <div  style={{
        fontWeight: "bold",
        fontSize: "1.2rem",
      }}>
        Propiedades almacenadas: {cantidadPropiedades}
      </div>
    );
  }

  const porcentaje = Math.round(
    (cantidadPropiedades / 4) * 100
  );

  return (
    <div  style={{
      fontWeight: "bold",
      fontSize: "1.2rem",
    }}>
      Uso de la aplicación: {porcentaje}% ({cantidadPropiedades}/4)
    </div>
  );
}

export default Porcentaje