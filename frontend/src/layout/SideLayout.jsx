import { data } from "../utils/dashboardData"
import { useAuth } from "../../context/AuthContext"
import { NavLink } from "react-router"
import Modal from "../components/Modal"

function SideLayout() {
    const { user } = useAuth()
    return (

        <aside className=" md:w-64 flex flex-col w-16
                 py-1 px-2  md:p-4 gap-4  " data-theme="dracula">

            {data[user.role].map((user) => {
                const Icon = user.icon
                return (

                    <div className="min-h-10 md:min-h-20 text-gray-100 flex items-center 
                cursor-pointer  justify-center md:justify-start  
                font-black text-xl rounded-lg gap-1
                         " key={user.label} >

                        < NavLink
                            to={user.path} className={({ isActive }) => isActive
                                ? "bg-blue-600 rounded-xl w-full flex gap-2 items-center py-4 px-2 md:justify-start justify-center" :
                                " w-full   flex cursor-pointer items-center gap-2 justify-center md:justify-start"}
                            end={user.label === "User"} 
                        >
                            <Icon size={20} />

                            <span className="hidden md:flex">
                                {user.label}
                            </span>
                        </NavLink>

                    </div >
                )
            })}
            <Modal />
        </aside>

    )
}

export default SideLayout