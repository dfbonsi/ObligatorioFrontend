import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import AgregarPropiedad from "./propiedades/AgregarPropiedad.jsx";
import PropiedadesByPropietario from "./propiedades/PropiedadesByPropietario.jsx";
import UpgradeUserPlan from "./UpgradeUserPlan.jsx";
import GraficaPropiedadesByUser from "./GraficaPropiedadesByUser.jsx";
import Categorias from "./categorias/Categorias.jsx";
import AgregarCategoria from "./categorias/AgregarCategoria.jsx";
import Porcentaje from "./Porcentaje.jsx"

const DashboardPropietario = () => {

  return (
    <Container className="my-5 contenido">
      <Row>
        {/* Columna Izquierda - Ocupa 4 de 12 espacios en pantallas medianas */}
        <Col md={4} className="mb-3 mb-md-0">
          <div className="p-3 bg-light border rounded">
            <UpgradeUserPlan />
          </div>
          <div className="p-3 bg-light border rounded">
          </div>
          <div className="p-3 bg-light border rounded">
            <Porcentaje />
          </div>
          <div className="p-3 bg-light border rounded">
          </div>
          <div className="p-3 bg-light border rounded">
            <AgregarPropiedad />
          </div>
          <div className="p-3 bg-light border rounded">
          </div>
          <div className="p-3 bg-light border rounded">
            <AgregarCategoria />
          </div>
        </Col>

        {/* Columna Derecha - Ocupa 8 de 12 espacios en pantallas medianas */}
        <Col md={8}>
          <div className="p-3 bg-light border rounded">
            <div className="p-3 bg-light border rounded">
               <PropiedadesByPropietario />
            </div>
            <div className="p-3 bg-light border rounded">
              <GraficaPropiedadesByUser
                nombreGrafica={"Cantidad de propiedades por usuario"}
              />
            </div>
            <div className="p-3 bg-light border rounded">
              <Categorias />
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardPropietario;