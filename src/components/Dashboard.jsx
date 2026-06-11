import { useNavigate, Navigate, Link, Outlet } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { cargaUsuarioLogueado } from "../redux/features/usuarioSlice";
import { cargaInicialPropiedades } from "../redux/features/propiedadesSlice";
import { cargaInicialCategorias } from "../redux/features/categoriasSlice";
import { obtenerPropiedadesApi, obtenerCategoriasApi } from "../services/apiServices";


const Dashboard = () => {
const navigate = useNavigate();
const dispatch = useDispatch();
const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    // No hay token
    if (!token) {
        navigate("/login");
        return;
    }
    try {
        const decoded = jwtDecode(token);
        // exp viene en segundos
        const tiempoActual = Date.now() / 1000;

        // Token expirado
        if (decoded.exp < tiempoActual) {
        localStorage.removeItem("token");
        setTimeout(() => {
            navigate("/login");
        }, 2000);
        return;
        }
        // Token válido
        setLoading(false);
        const usuarioLogueado = {
            userId: decoded.userId,
            email: decoded.email,
            roles: decoded.roles,
            plan: decoded.plan
        }
        dispatch(cargaUsuarioLogueado(usuarioLogueado));
    } catch (error) {
        // Token inválido
        localStorage.removeItem("token");
        navigate("/login");
    }
    }, [navigate]);

    useEffect(() => {
        const obtenerPropiedades = async () => {
        try {
            const propiedades = await obtenerPropiedadesApi();
            dispatch(cargaInicialPropiedades(propiedades));
        } catch (error) {
            if (error.code === "ERR_CANCELED") return;
            console.error(error);
        }
        };
        obtenerPropiedades();
    }, []); 

    useEffect(() => {
        const obtenerCategorias = async () => {
        try {
            const categorias = await obtenerCategoriasApi();
            dispatch(cargaInicialCategorias(categorias));
        } catch (error) {
            console.error(error);
        }
        };
        obtenerCategorias();
    }, []); 

    // Mientras valida
    if (loading) {
    return <h1>Cargando...</h1>;
    }

    return (
        <div>
        <h1>Alquiler y venta de casas</h1>
        <nav className="d-flex justify-content-end align-items-center gap-2 me-4">
            <Link to="/login">Ir a Login</Link>
            <button
            onClick={() => {
                localStorage.removeItem("token");
                navigate("/login");
            }}
            >
            Logout
            </button>
        </nav>

        <Outlet></Outlet>
        </div>
    );
};
export default Dashboard;