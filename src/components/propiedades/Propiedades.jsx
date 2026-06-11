import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DataTable from "react-data-table-component";
import { crearColumnasPropiedades } from "./ColumnasPropiedades.jsx";
import FiltroPropiedades from "./FiltroPropiedades.jsx";
import { toast } from "react-toastify";

const Propiedades = () => {
  const dispatch = useDispatch();
  const propiedades = useSelector((state) => state.propiedadesSlice);
  const usuario = useSelector((state) => state.usuarioSlice);

  const [textoFiltro, setTextoFiltro] = useState("");

  const propiedadesFiltradas = useMemo(() => {
    const filtro = textoFiltro.trim().toLowerCase();
    if (!filtro) return propiedades;
    return propiedades.filter((propiedad) =>
     [
        propiedad.title,
        propiedad?.location.zone,
        propiedad?.categoryId?.categoryName
        ].some((valor) =>
        String(valor ?? "")
          .toLowerCase()
          .includes(filtro.toLowerCase())
      )
    );
  }, [propiedades, textoFiltro]);

  //Agrego el slice para eliminar la columna de acciones
  const columnas = crearColumnasPropiedades({}).slice(0, -1);

  return (
    <>
      <FiltroPropiedades
        textoFiltro={textoFiltro}
        setTextoFiltro={setTextoFiltro}
      />

      <DataTable
        title="Propiedades"
        columns={columnas}
        data={propiedadesFiltradas}
        pagination
        highlightOnHover
        striped
      />
    </>
  );
};

export default Propiedades;
