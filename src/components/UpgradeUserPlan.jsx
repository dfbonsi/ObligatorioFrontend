import Button from "react-bootstrap/Button";
import { updateUserPlan } from "../services/apiServices";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { jwtDecode } from "jwt-decode";
import { cargaUsuarioLogueado } from "../redux/features/usuarioSlice";

const UpgradeUserPlan = () => {
    const dispatch = useDispatch();
    const usuario = useSelector((state) => state.usuarioSlice);

    const onSubmit= async () => {
        try {
          const newToken = await updateUserPlan();
            if (newToken) {
                const tokenString = newToken.token;
                localStorage.setItem("token", tokenString);
                const decoded = jwtDecode(tokenString);
                const usuarioLogueado = {
                            userId: decoded.userId,
                            email: decoded.email,
                            roles: decoded.roles,
                            plan: decoded.plan
                        }
               dispatch(cargaUsuarioLogueado(usuarioLogueado));
               toast.success(newToken.message);
            }

        } catch (error) {
            toast.error(
                "Hubo un error al generar la descripcion. Por favor, intenta nuevamente." +
                    (error.response?.data?.message || error.message),
                );
        }
    }

    return (
        <div >
            {usuario.plan === "plus" ? (
                <button onClick={onSubmit}> Haz click aqui para mejorar tu plan!</button>
            ) : (
                <p style={{
                fontWeight: "bold",
                fontSize: "1.2rem",
                }}>Plan premium ya adquirido</p>
            )}
        </div>
    );
};

export default UpgradeUserPlan;