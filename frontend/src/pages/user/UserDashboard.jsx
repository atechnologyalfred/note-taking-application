import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext"
import { api } from "../../api/auth.api";
import NoteCard from "../../components/NoteCard";
import { useNavigate } from "react-router";
function UserDashboard() {
  const navigate = useNavigate()
  const [data, setData] = useState([]);
  const { user: { firstname, lastname }, loading, error, setError, setLoading } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError("")
        const res = await api.get("/my-notes");
        setData(res.data.data)
        setLoading(false)
      } catch (err) {
        if (err.response) {
          setError(err.response.data?.message) || "Something went wrong while fetching notes"
        }
        if (err.response.data.message === "jwt expired") {
          navigate("/login");
        }

      } finally {
        setLoading(false)

      }
    }
    fetchData()
  }, [])

  if (loading) return <div
    className="absolute min-h-screen left-1/2 top-1/2 flex">
    <div
      className="border-2 border-slate-400 rounded-full border-t-green-800 
    animate-spin w-6 h-6 md:w-8 md:h-8"></div>
  </div >

  if (error) {
    return <div
      className="absolute min-h-screen left-1/2 text-slate-600 -ml-20 md:-ml-30 max-w-20 
      text-center md:w-full  top-1/2 ">
      {error}
    </div>
  }

  return (
    <div className=" px-2 bg-stone-100" >

      <div className="flex justify-between min-h-20 text-slate-800 -mt-4  items-center px-4">
        <h1 className="md:text-xl  text-slate-800"><span>{firstname.toUpperCase()}</span>
          <span className="hidden md:flex">{lastname.toUpperCase()}</span>  </h1>
        <span>
          Image
        </span>

      </div>
      <main className="grid  grid-cols-[repeat(auto-fit,minmax(280px,350px))] justify-center gap-4 mt-4  sm:p-6">
        {data?.map((data) => <NoteCard note={data} key={data._id} />)}


      </main>

    </div>
  )
}

export default UserDashboard