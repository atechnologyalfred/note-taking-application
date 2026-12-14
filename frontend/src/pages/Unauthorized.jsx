import { NavLink } from "react-router"
function Unauthorized() {
  return (
    <div className="min-h-screen flex flex-col
    justify-center items-center bg-slate-500 ">
      <div>
        <h1 className="text-4xl text-center">
          <p>🚫</p>
          UnAUTHORIZED 
        </h1>
        

      </div>
      <p>Please return to home page </p>
      <NavLink to="/">
        <button
          className="bg-white py-2 px-4 mt-4  cursor-pointer
          rounded hover:ring-2 hover:ring-blue-200">Home</button>
      </NavLink>
    </div>
  )
}

export default Unauthorized