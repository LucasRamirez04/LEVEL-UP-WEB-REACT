import { Navigate } from "react-router-dom";
import { estaLogueado, obtenerRol } from "../../auth/auth";

function RutaProtegida({ children, rolRequerido }) {
    if (!estaLogueado()) {
        return (
            <Navigate
                to="/login"
                state={{ mensaje: "Debes iniciar sesión para acceder a esta sección." }}
                replace
            />
        );
    }

    if (rolRequerido && obtenerRol()?.toUpperCase() !== rolRequerido.toUpperCase()) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default RutaProtegida;