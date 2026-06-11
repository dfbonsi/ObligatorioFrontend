import { toast } from "react-toastify";
import { useState, useRef } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { LoginApi } from "../services/apiServices.js";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const tokenObject = await LoginApi(email, password);
      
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>

        <Button variant="primary" type="submit" disabled={!email.trim() || !password.trim()}>
          Submit
        </Button>
      </Form>

      <button onClick={() => navigate("/register")}>Crear usuario</button>
    </>
  );
};

export default Login;
