import { useState } from "react";
import { useDispatch } from "react-redux";
import { agregarCategoriaRedux } from "../../redux/features/categoriasSlice.js";
import { agregarCategoriaApi } from "../../services/apiServices.js";
import { toast } from "react-toastify";

const AgregarCategoria = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [agregando, setAgregando] = useState(false);

  const handlerClick = async () => {
    const titleLimpio = title.trim().toUpperCase();

    if (!titleLimpio || agregando) return;

    try {
      setAgregando(true);

      const categoria = {
        categoryName: titleLimpio
      };

      const { category } = await agregarCategoriaApi(categoria);

      dispatch(
        agregarCategoriaRedux({
          category
        }),
      );

      setTitle("");
    } catch (error) {
      console.error("Error al agregar categoria:", error);
      toast.error(
        "Hubo un error al agregar la categoria. Por favor, intenta nuevamente." +
          (error.response?.data?.message || error.message),
      );
    } finally {
      setAgregando(false);
    }
  };

  const handlerChange = (e) => {
    setTitle(e.target.value);
  };

  return (
    <div className="agregar">
      <label>Agregar categoria:</label>
      <input
        type="text"
        name="txtAgregar"
        value={title}
        onChange={handlerChange}
      />
      <input
        type="button"
        value={agregando ? "Agregando..." : "Agregar categoria"}
        onClick={handlerClick}
        disabled={agregando || !title.trim()}
      />
    </div>
  );
};

export default AgregarCategoria;
