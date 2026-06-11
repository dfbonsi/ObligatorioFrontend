import { toast } from "react-toastify";
import { useState, useRef, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { obtenerRolesApi, registerUserApi } from "../services/apiServices.js";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

const Register = () => {
 const dispatch = useDispatch();
 const navigate = useNavigate();
 const [password, setPassword] = useState("");
 const [repeatPassword, setRepeatPassword] = useState("");
 const [roles, setRoles] = useState([]);
 const [rolSeleccionado, setRolSeleccionado] = useState("user");
 const firstNameRef = useRef();
 const lastNameRef = useRef();
 const emailRef = useRef();
 
 useEffect(() => {
    const loadRoles = async () => {
      const roles = await obtenerRolesApi();
      setRoles(roles);
    };
    loadRoles();
  }, []);

 const handleChange = (e) => {
    const texto = e.target.value;
    setPassword(texto);
  };
  
  const handleSubmit = async (e) => {
      e.preventDefault();

      const User = {
        firstName: firstNameRef.current.value,
        lastName: lastNameRef.current.value,
        email: emailRef.current.value,
        password: password,
        roles: rolSeleccionado === "user" ? ["user"]: ["user", rolSeleccionado]
      }
      
      try {
        const tokenObject = await registerUserApi(User);
  
        if (tokenObject) {
          const tokenString = tokenObject.token;
          localStorage.setItem("token", tokenString);
          navigate("/");
        }
      } catch (error) {
        const mensajeError =
          error || "Hubo un error en el registro, intente nuevamente";
  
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
        <Form.Group className="mb-3" controlId="formBasicFirstName">
          <Form.Label>First Name</Form.Label>
          <Form.Control
            type="text"
            required
            minLength={3}
            maxLength={50}
            placeholder="Ingrese primer nombre"
            ref={firstNameRef}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formBasicLastName">
          <Form.Label>Last Name</Form.Label>
          <Form.Control
            type="text"
            required
            minLength={3}
            maxLength={50}
            placeholder="Ingrese apellido"
            ref={lastNameRef}
          />
        </Form.Group>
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
        <Form.Group className="mb-3">
          <Form.Label>Repetir contraseña</Form.Label>
          <Form.Control
            type="password"
            value={repeatPassword}
            onChange={(e) => setRepeatPassword(e.target.value)}
          />
          {repeatPassword && password !== repeatPassword && (
            <Form.Text className="text-danger" style={{
              fontWeight: "bold",
              fontSize: "1.0rem",
            }}>
              Las contraseñas no coinciden.
            </Form.Text>
          )}
        </Form.Group>
        <Form.Group className="mb-3 d-flex justify-content-center gap-4" controlId="formBasicRol">
          {roles.map(role => (
            <Form.Check
              className="radio-grande"
              key={role}
              type="radio"
              name="role"
              label={role}
              value={role}
              checked={rolSeleccionado === role}
              onChange={(e) => setRolSeleccionado(e.target.value)}
            />
          ))}
        </Form.Group>

        <Button variant="primary" type="submit" disabled={!password.trim() || !repeatPassword.trim() || password !== repeatPassword}>
          Submit
        </Button>
      </Form>

      <button onClick={() => navigate("/login")}>Volver al login</button>
    </>
  );
};

export default Register;