import Grafica from "./Grafica";
import { useSelector } from "react-redux";

const GraficaTarjetaEstado = ({ nombreGrafica }) => {
  const propiedades = useSelector((state) => state.propiedadesSlice);

  const reducer = (acumulador, propiedad) => {
      const userEmail = propiedad?.userId?.email;
        if (!acumulador[userEmail]) {
            acumulador[userEmail] = {
                    cantidad: 0,
                    };
        }
         acumulador[userEmail].cantidad++;
    return acumulador;
  };

  const datosConjuntos = propiedades?.reduce(reducer, {});

  const listaUserEmail = Object.keys(datosConjuntos);
  const listaCantidadPropiedades = Object.values(datosConjuntos).map(item => item.cantidad);


  return (
    <>
      <Grafica
        etiquetas={listaUserEmail}
        datos={listaCantidadPropiedades}
        nombreGrafica={nombreGrafica}
        nombreDatos={"Propiedades"}
      ></Grafica>
    </>
  );
};

export default GraficaTarjetaEstado;
