import { useId, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
//import SubirImagen from "./SubirImagen.jsx";
import { agregarPropiedadApi, generarDescripcionIaApi} from "../../services/apiServices.js";
import { agregarPropiedadRedux } from "../../redux/features/propiedadesSlice.js";
import { toast } from "react-toastify";

const AgregarPropiedad = () => {
  const dispatch = useDispatch();
  const categorias = useSelector((state) => state.categoriasSlice);
  const usuario = useSelector((state) => state.usuarioSlice);

  const [agregando, setAgregando] = useState(false);
   
  //campos para agregar propiedades
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(categorias.length > 0 ? categorias[0].id : "");
  const [description, setDescription] = useState("");
  const title = useRef();
  const rooms = useRef();
  const bathrooms = useRef();
  const price_by_night = useRef();
  const city = useRef();
  const zone = useRef();
  const address = useRef();
  //const [imagen, setImagen] = useState(null);
  //const [subirImagenKey, setSubirImagenKey] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setAgregando(true);
      const propiedad = {
        title: title.current.value.trim(),
        description : description,
        rooms: rooms.current.value,
        bathrooms: bathrooms.current.value,
        price_by_night : price_by_night.current.value,
        location : {
          city : city.current.value,
          zone : zone.current.value,
          address : address.current.value
        },
        categoryId : categoriaSeleccionada
      };

      // Solo agrega las propiedades si existe imagen
      /* if (imagen) {
        tarea.imageUrl = imagen.imageUrl;
        tarea.imagePublicId = imagen.imagePublicId;
      } */

      const nuevaPropiedad = await agregarPropiedadApi(propiedad);
      const categoria = categorias.find(
        (c) => c.id === nuevaPropiedad?.propiedad.categoryId
      );
      dispatch(
        agregarPropiedadRedux({
          ...nuevaPropiedad.propiedad,
          categoryId: categoria ,
          userId: { email: usuario.email }
        }),
      );

      setDescription("");
      title.current.value = "";
      rooms.current.value = "";
      bathrooms.current.value = "";
      price_by_night.current.value = "";
      city.current.value = ""; 
      zone.current.value = "";
      address.current.value = "";
      //setImagen(null);
      //setSubirImagenKey((key) => key + 1);
    } catch (error) {
      toast.error(
        "Hubo un error al agregar la Propiedad. Por favor, intenta nuevamente." +
          (error.response?.data?.message || error.message),
      );
    } finally {
      setAgregando(false);
    }
  };
  const handleOnClickDescriptionIA = async () => {
    try {
      setAgregando(true);
       const propiedad = {
        title: title.current.value.trim(),
        rooms: rooms.current.value,
        bathrooms: bathrooms.current.value,
        price_by_night : price_by_night.current.value,
        location : {
          city : city.current.value,
          zone : zone.current.value
        }
      };
      const descripcion = await generarDescripcionIaApi(propiedad);
      setDescription(descripcion.descripcion);
    } catch (error) {
      toast.error(
        "Hubo un error al generar la descripcion. Por favor, intenta nuevamente." +
          (error.response?.data?.message || error.message),
      );
    } finally {
      setAgregando(false);
    }
  }
  const handlerChange = (e) => {
    setDescription(e.target.value);
  };

  return (
    <div className="agregar">
     <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Titulo:</Form.Label>
          <Form.Control
            type="text"
            required
            minLength={3}
            maxLength={100}
            placeholder="Ingrese titulo"
            ref={title}
          />
        </Form.Group>
        <Form.Group className="mb-3" >
          <Form.Label>Descripcion:</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            required
            minLength={10}
            maxLength={500}
            placeholder="Ingrese descripcion"
            value={description}
            onChange={handlerChange}
            
          />
          <Button onClick={handleOnClickDescriptionIA}>Generar descripcion</Button>
        </Form.Group>
        <Form.Group className="mb-3" >
          <Form.Label>Habitaciones:</Form.Label>
          <Form.Control
            type="number"
            required
            placeholder="Ingrese cantidad de habitaciones"
            ref={rooms}
          />
        </Form.Group>
        <Form.Group className="mb-3" >
          <Form.Label>Baños:</Form.Label>
          <Form.Control
            type="number"
            required
            placeholder="Ingrese cantidad de baños"
            ref={bathrooms}
          />
        </Form.Group>
        <Form.Group className="mb-3" >
          <Form.Label>Precio por noche:</Form.Label>
          <Form.Control
            type="number"
            required
            placeholder="Ingrese precio por noche"
            ref={price_by_night}
          />
        </Form.Group>
        <Form.Group className="mb-3" >
          <Form.Label>Ciudad:</Form.Label>
          <Form.Control
            type="text"
            required
            placeholder="Ingrese ciudad"
            ref={city}
          />
        </Form.Group>
        <Form.Group className="mb-3" >
          <Form.Label>Zona:</Form.Label>
          <Form.Control
            type="text"
            required
            placeholder="Ingrese barrio"
            ref={zone}
          />
        </Form.Group>
        <Form.Group className="mb-3" >
          <Form.Label>Direccion:</Form.Label>
          <Form.Control
            type="text"
            required
            placeholder="Ingrese direccion"
            ref={address}
          />
        </Form.Group>
         <Form.Group className="mb-3" >
          <Form.Label>Category:</Form.Label>
          <Form.Select 
            required 
            value={categoriaSeleccionada}
            onChange={(e) => setCategoriaSeleccionada(e.target.value)}>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.categoryName}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
       
        <Button variant="primary" type="submit" disabled={agregando}>
          Agregar Propiedad
        </Button>
      </Form>
      {/* <SubirImagen key={subirImagenKey} onImageUploaded={setImagen} /> */}
    </div>
    
  );
};

export default AgregarPropiedad;
