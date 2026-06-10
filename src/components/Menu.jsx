import { useSelector } from "react-redux";

const Menu = ({ selectedRole, onRoleChange }) => {
  const usuario = useSelector((state) => state.usuarioSlice);
  return (
    <div className="menu">
          <h6>Usuario: {usuario.email}</h6>
        
          <h6>Seleccione rol:</h6>
          <select
          value={selectedRole}
          onChange={(e) => onRoleChange(e.target.value)}
          >
          {usuario.roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
          </select>
    </div>
  );
};

export default Menu;
