import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
        return <Navigate to="/login" replace />;
    }

    let user;

    try {
        user = JSON.parse(storedUser);
    }
    catch {
        localStorage.removeItem("user");
        return <Navigate to="/login" replace />;
    }

    const allowedRoles = Array.isArray(role) ? role : [role];

    if (role && !allowedRoles.includes(user.role?.roleName)) {

        if (user.role?.roleName === "Admin") {
            return <Navigate to="/admin" replace />;
        }

        return <Navigate to="/user" replace />;
    }

    return children;
}

export default ProtectedRoute;