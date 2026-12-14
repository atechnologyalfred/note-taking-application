import { useAuth } from "../../context/AuthContext"
import { Navigate } from "react-router"
function DashboardRedirect() {
    const { user } = useAuth();
    if (!user) {
        return <Navigate to="/login" />
    }
    if (user.role === "user") {
        return < Navigate to="/user/dashboard" replace />
    }
    if (user.role === "admin") {
        return <Navigate to="/admin/dashboard" replace />
    }
    return <Navigate to="/login" replace />
}

export default DashboardRedirect;