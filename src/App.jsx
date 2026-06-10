import './App.css'
import Menu from "./components/Menu.jsx";
import { useState } from "react";
import "./styles/estilos.css";
import DashboardPropietario from './components/DashboardPropietario.jsx';
import DashboardUser from './components/DashboardUser.jsx';

function App() {
  const [selectedRole, setSelectedRole] = useState("user");

  return (
     <div>
      <Menu
        selectedRole={selectedRole}
        onRoleChange={setSelectedRole}
      />
      <main>
        {selectedRole === "user" && <DashboardUser />}
        {selectedRole === "propietario" && <DashboardPropietario />}
      </main>
    </div>
  );
}

export default App;
