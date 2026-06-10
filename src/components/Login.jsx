import { toast } from "react-toastify";
import { useState, useRef } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { LoginApi } from "../services/apiServices.js";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [deshabilitarSubmit, setDeshabilitarSubmit] = useState(false);
  const navigate = useNavigate();
  const emailRef = useRef();
  const [password, setPassword] = useState("lisa");

  const handleChange = (e) => {
    const texto = e.target.value;
    setPassword(texto);
    setDeshabilitarSubmit(texto.length == 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const Email = emailRef.current.value;

    try {
      const tokenObject = await LoginApi(Email, password);
      
      if (tokenObject) {
        const tokenString = tokenObject.token;
        localStorage.setItem("token", tokenString);
        navigate("/");
      }
    } catch (error) {
      const mensajeError =
        error || "Hubo un error en el login, intente nuevamente";

      toast(mensajeError, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
  };

  return (
    <>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            required
            placeholder="Ingrese email"
            ref={emailRef}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            required
            minLength={3}
            maxLength={20}
            placeholder="Password"
            value={password}
            onChange={handleChange}
          />
        </Form.Group>

        <Button variant="primary" type="submit" disabled={deshabilitarSubmit}>
          Submit
        </Button>
      </Form>

      <button onClick={() => navigate("/register")}>Crear usuario</button>
    </>
  );
};

export default Login;
