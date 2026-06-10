import { useSelector } from "react-redux";

const Porcentaje = () => {
  const usuario = useSelector((state) => state.usuarioSlice);
  const propiedades = useSelector((state) => state.propiedadesSlice);

  const cantidadPropiedades = propiedades.filter(
    (d) => d.userId?.email === usuario.email
  ).length;

  if (usuario.plan === "premium") {
    return (
      <div>
        Propiedades almacenadas: {cantidadPropiedades}
      </div>
    );
  }

  const porcentaje = Math.round(
    (cantidadPropiedades / 4) * 100
  );

  return (
    <div>
      Uso de la aplicación: {porcentaje}% ({cantidadPropiedades}/4)
    </div>
  );
}

export default Porcentaje