import { useContext, useState, createContext } from "react";
import { useNavigate } from "react-router";

const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false)
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("");



    const [token, setToken] = useState(() => localStorage.getItem("token") || null)
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null
    });



    const login = async (user, token) => {

        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token)
        setUser(user)
        setToken(token)
        setSuccess(true)

    }
    const isAuth = Boolean(user && token)


    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        setToken(null);
        navigate("/login", { replace: true })
    }

    return <AuthContext value={{
        setIsOpen, isOpen, login, user, logout, error, setError,
        success, setSuccess, loading, setLoading, token, isAuth
    }} >
        {children}
    </AuthContext>
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    return context
}
