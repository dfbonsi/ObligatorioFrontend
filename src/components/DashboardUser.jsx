import Propiedades from "./propiedades/Propiedades.jsx";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const DashboardUser = () => {
  return (
    <Container className="my-5 contenido">
      <Row>
        {/* Columna Derecha - Ocupa 8 de 12 espacios en pantallas medianas */}
        <Col >
          <div className="p-3 bg-light border rounded">
            <Propiedades />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardUser;