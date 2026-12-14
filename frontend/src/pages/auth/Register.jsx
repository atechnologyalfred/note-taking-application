import FormField from "../../components/FormField.jsx";
import AuthLayout from "../../layout/AuthLayout.jsx";
import Button from "../../components/Button.jsx";
import authAPI from "../../api/auth.api.js"
import { useState } from "react";
import { replace, useNavigate } from 'react-router';


function Register() {
  const navigate = useNavigate()
  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: ""
  })

  const [loading, setLoading] = useState(false);
  const [success, setsuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value
    }))
  }


  const handleClick = async (e) => {
    try {
      e.preventDefault();
      setLoading(true)
      setsuccess(false)
      setError("")
      const response = await authAPI.post("/register", user)
      const data = response.data;
      console.log(data);
      setsuccess(true);
      setTimeout(() => {
        navigate("/login", replace)
      }, 2000)
      setUser("")


    } catch (error) {
      console.log(error.response.data.message || "Failed to register")
      setError(error.response.data.message || "Failed to register")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <AuthLayout >
        <div className=" mx-auto justify-center  flex">
          {loading && <div className="flex gap-4 justify-center items-center">
            <p className="text-red-400 italic">Loading</p>
            <div className="w-6 h-6 border-2 border-white border-t-red-600 animate-spin rounded-full"></div></div>}
          {success && <p className="text-green-400 italic">`{user.email} registered successfully</p>}
          {error && <p className="text-red-300 italic font-thin">{error}</p>}

        </div>
        <FormField
          title="First name:"
          placeholder="First Name"
          id="first-name"
          name="firstname"
          value={user.firstname}
          onChange={handleChange}
        />
        <FormField
          title="Last name:"
          placeholder="Last Name"
          id="lastname"
          name="lastname"
          value={user.lastname}
          onChange={handleChange}
        />
        <FormField
          title="Email:"
          placeholder="Email"
          type="email"
          id="email"
          name="email"
          value={user.email}
          onChange={handleChange}
        />
        <FormField
          title="Password"
          type="password"
          placeholder="Password"
          id="password"
          name="password"
          value={user.password}
          onChange={handleChange}
        />
        <Button style="bg-blue-500 text-bold text-white" onClick={handleClick} />
      </AuthLayout>
    </>
  )
}

export default Register