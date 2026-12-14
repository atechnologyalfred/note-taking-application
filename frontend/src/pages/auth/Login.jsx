import AuthLayout from "../../layout/AuthLayout.jsx"
import FormField from "../../components/FormField.jsx"
import Button from "../../components/Button.jsx"
import { useAuth } from "../../../context/AuthContext.jsx"
import { useState } from "react"
import { useNavigate } from "react-router"
import authAPI from "../../api/auth.api.js"

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, error, loading, success, setError, setSuccess, setLoading } = useAuth()
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);
      setSuccess("");
      setError("");
      const response = await authAPI.post("/login", { email, password });
      const user = response.data.user;
      const token = response.data.token
      login(user, token);
      if (user.role === "admin") {
        navigate("/admin/dashboard", { replace: true })
      } else if (user.role === "user") {
        navigate("/user/dashboard", { replace: true })
      } else {
        navigate("/unauthorized");
      }

    } catch (err) {
      setError(err.response?.data.message);
      console.log(err)
    } finally {
      setLoading(false)
    }


  }
  return <>
    <AuthLayout >
      <div className=" mx-auto justify-center  flex">
        {loading && <div className="flex gap-4 justify-center items-center">
          <p className="text-red-400 italic">Loading</p>
          <div className="w-6 h-6 border-2 border-white border-t-red-600 animate-spin rounded-full"></div></div>}
        {success && <p className="text-green-400 italic tracking-wide">"login successfully"</p>}
        {error && <p className="text-red-300 italic font-thin">{error}</p>}
      </div>
      <FormField
        title="Email:"
        placeholder="Email"
        type="email"
        id="email"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <FormField
        title="Password:"
        type="password"
        placeholder="Password"
        id="password"
        name="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button style="bg-green-600 hover:bg-green-600/80 text-white "
        onClick={handleSubmit} />
    </AuthLayout>
  </>
}

