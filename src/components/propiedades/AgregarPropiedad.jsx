import { useId, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {Form, Row, Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import SubirImagen from "../SubirImagen.jsx";
import { agregarPropiedadApi, generarDescripcionIaApi} from "../../services/apiServices.js";
import { agregarPropiedadRedux } from "../../redux/features/propiedadesSlice.js";
import { toast } from "react-toastify";

const AgregarPropiedad = () => {
  const dispatch = useDispatch();
  const categorias = useSelector((state) => state.categoriasSlice);
  const usuario = useSelector((state) => state.usuarioSlice);
  const [subiendoImagen, setSubiendoImagen] = useState(false);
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
  const [imagen, setImagen] = useState(null);
  const [subirImagenKey, setSubirImagenKey] = useState(0);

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

      // Solo agrega a las propiedades si existe imagen
      if (imagen) {
        propiedad.imageUrl = imagen.imageUrl;
        propiedad.imagePublicId = imagen.imagePublicId;
      }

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
      setImagen(null);
      setSubirImagenKey((key) => key + 1);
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
        <Form.Group as={Row} className="mb-3">
          <Form.Label column sm={2}>Titulo:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="text"
              required
              minLength={3}
              maxLength={100}
              placeholder="Ingrese titulo"
              ref={title}
            />
          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" >
          <Form.Label column sm={2}>Descripcion:</Form.Label>
          <Col sm={10}>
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
            <Button onClick={handleOnClickDescriptionIA}>Generar descripcion con IA</Button>
          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" >
          <Form.Label column sm={2}>Habitaciones:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="number"
              required
              placeholder="Ingrese cantidad de habitaciones"
              ref={rooms}
            />
          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" >
          <Form.Label column sm={2}>Baños:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="number"
              required
              placeholder="Ingrese cantidad de baños"
              ref={bathrooms}
            />
          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" >
          <Form.Label column sm={2}>Precio por noche:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="number"
              required
              placeholder="Ingrese precio por noche"
              ref={price_by_night}
            />
          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" >
          <Form.Label column sm={2}>Ciudad:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="text"
              required
              placeholder="Ingrese ciudad"
              ref={city}
            />
          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" >
          <Form.Label column sm={2}>Zona:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="text"
              required
              placeholder="Ingrese barrio"
              ref={zone}
            />
          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" >
          <Form.Label column sm={2}>Direccion:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="text"
              required
              placeholder="Ingrese direccion"
              ref={address}
            />
          </Col>
        </Form.Group>
         <Form.Group as={Row} className="mb-3" >
          <Form.Label column sm={2}>Category:</Form.Label>
          <Col sm={10}>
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
          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" >
          <Col sm={10}>
            <SubirImagen 
              key={subirImagenKey}  
              onImageUploaded={setImagen}
              setSubiendoImagen={setSubiendoImagen} />
          </Col>
        </Form.Group>
        <Button variant="primary" type="submit" disabled={agregando || subiendoImagen}>
          Agregar Propiedad
        </Button>
      </Form>
    </div>
    
  );
};

export default AgregarPropiedad;
