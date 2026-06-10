import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DataTable from "react-data-table-component";
import { crearColumnasPropiedades } from "./ColumnasPropiedades.jsx";
import FiltroPropiedades from "./FiltroPropiedades.jsx";
import { toast } from "react-toastify";
import { editarPropiedadRedux, eliminarPropiedadRedux } from "../../redux/features/propiedadesSlice.js";
import { editarPropiedadApi, eliminarPropiedadApi } from "../../services/apiServices.js";

const Propiedades = () => {
  const dispatch = useDispatch();

 const usuario = useSelector((state) => state.usuarioSlice);
 const propiedades = useSelector((state) => state.propiedadesSlice);
 const categorias = useSelector((state) => state.categoriasSlice);

  const [idEditando, setIdEditando] = useState(null);
  const [textoFiltro, setTextoFiltro] = useState("");
  const [tituloEditado, setTituloEditado] = useState("");
  const [descripcionEditado, setDescripcionEditado] = useState("");
  const [roomsEditado, setRoomsEditado] = useState("");
  const [bathroomsEditado, setBathroomsEditado] = useState("");
  const [price_by_nightEditado, setPrice_by_nightEditado] = useState("");
  const [cityEditado, setCityEditado] = useState("");
  const [zoneEditado, setZoneEditado] = useState("");
  const [addressEditado, setAddressEditado] = useState("");
  
  const propiedadesFiltradas = useMemo(() => {
    const propiedadesByPropietario = propiedades?.filter((propiedad) => propiedad?.userId?.email === usuario.email);
    const filtro = textoFiltro.trim().toLowerCase();
    if (!filtro) return propiedadesByPropietario;
    return propiedadesByPropietario.filter((propiedad) =>
      [
        propiedad.title,
        propiedad.description,
        propiedad.location.city
        ].some((valor) =>
        String(valor ?? "")
          .toLowerCase()
          .includes(filtro)
      )
    );
  }, [propiedades, textoFiltro]);

  const empezarEdicion = (row) => {
    setIdEditando(row.id);
    setTituloEditado(row.title);
    setDescripcionEditado(row.title);
    setRoomsEditado(row.rooms);
    setBathroomsEditado(row?.bathrooms);
    setPrice_by_nightEditado(row.price_by_night);
    setCityEditado(row?.location.city);
    setZoneEditado(row?.location.zone);
    setAddressEditado(row?.location.address);
  };

  const guardarEdicion = async (row) => {
    const propiedadEditada = {
      title: tituloEditado.trim(),
      description : descripcionEditado,
      rooms: roomsEditado,
      bathrooms: bathroomsEditado,
      price_by_night : price_by_nightEditado,
      location : {
        city : cityEditado,
        zone : zoneEditado,
        address : addressEditado
      }
    };

    try {
      await editarPropiedadApi(row.id, propiedadEditada);
      dispatch(editarPropiedadRedux({ id: row.id, ...propiedadEditada }));

      setIdEditando(null);
      setTituloEditado("");
      setDescripcionEditado("");
      setRoomsEditado("");
      setBathroomsEditado("");
      setPrice_by_nightEditado("");
      setCityEditado("");
      setZoneEditado("");
      setAddressEditado("");
    } catch (error) {
      console.error("Error al editar propiedad:", error);
      toast.error(
        "Hubo un error al editar la propiedad. Por favor, intenta nuevamente." +
          (error.response?.data?.message || error.message),
      );
    }
  };

  const eliminar = async (id) => {
    try {
      await eliminarPropiedadApi(id);
      dispatch(eliminarPropiedadRedux(id));
    } catch (error) {
      toast.error(
        "Hubo un error al eliminar la propiedad. Por favor, intenta nuevamente.",
        error.message,
      );
      console.error("Error al eliminar Propiedad:", error);
    }
  };

  const columnas = crearColumnasPropiedades({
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
  });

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
