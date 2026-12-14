import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../context/AuthContext.jsx";
function ProtectedRoute({ allowedRoles }) {
    const { user, isAuth } = useAuth()
    if (!isAuth) {
        return <Navigate to="/login" />
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {

      return  <Navigate to="/unauthorized" />
    }

    return <Outlet />
}

export default ProtectedRoute