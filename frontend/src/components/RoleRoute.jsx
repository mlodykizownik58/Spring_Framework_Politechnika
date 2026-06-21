import { Navigate } from "react-router-dom";

function RoleRoute({ children, allowedRole }) {
    const loggedIn = localStorage.getItem("loggedIn");
    const role = localStorage.getItem("role");

    if (loggedIn !== "true") {
        return <Navigate to="/login" />;
    }

    if (role !== allowedRole) {
        return <Navigate to="/login" />;
    }

    return children;
}

export default RoleRoute;