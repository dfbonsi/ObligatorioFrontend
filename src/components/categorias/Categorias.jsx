import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DataTable from "react-data-table-component";
import { editarCategoriaRedux, eliminarCategoriaRedux } from "../../redux/features/categoriasSlice.js";
import { editarCategoriaEnPropiedadesRedux, eliminarCategoriaEnPropiedadesRedux } from "../../redux/features/propiedadesSlice.js";
import { editarCategoriaApi, eliminarCategoriaApi } from "../../services/apiServices.js";
import { crearColumnasCategorias } from "./ColumnasCategorias.jsx";
import { toast } from "react-toastify";



const Categorias = () => {
  const dispatch = useDispatch();

  const categorias = useSelector((state) => state.categoriasSlice);
 
  const [idEditando, setIdEditando] = useState(null);
  const [tituloEditado, setTituloEditado] = useState("");

  const empezarEdicion = (row) => {
    setIdEditando(row.id);
    setTituloEditado(row.categoryName);
  };

  const guardarEdicion = async (row) => {
    const categoriaEditada = {
      categoryName: tituloEditado.trim().toUpperCase()
    };
    try {
      await editarCategoriaApi(row.id, categoriaEditada);
      dispatch(editarCategoriaRedux({ id: row.id, ...categoriaEditada }));
      dispatch(editarCategoriaEnPropiedadesRedux({ id: row.id, ...categoriaEditada }));
      setIdEditando(null);
      setTituloEditado("");
    } catch (error) {
      toast.error(
        "Hubo un error al editar la categoria. Por favor, intenta nuevamente." +
          (error.response?.data?.message || error.message),
      );
    }
  };

  const eliminar = async (id) => {
    try {
      await eliminarCategoriaApi(id);
      dispatch(eliminarCategoriaRedux(id));
      dispatch(eliminarCategoriaEnPropiedadesRedux(id));
    } catch (error) {
      toast.error(
        "Hubo un error al eliminar la categoria. Por favor, intenta nuevamente.",
        error.message,
      );
    }
  };

  const columnas = crearColumnasCategorias({
    idEditando,
    tituloEditado,
    setTituloEditado,
    empezarEdicion,
    guardarEdicion,
    eliminar,
  });

  return (
    <>
      <DataTable
        title="Categorias"
        columns={columnas}
        data={categorias}
        pagination
        highlightOnHover
        striped
      />
    </>
  );
};

export default Categorias;
