import { useAuth } from "../../context/AuthContext"
import { LogOut } from "lucide-react"
function Modal() {
    const { logout } = useAuth()
    const handleLogout = () => {
        logout()
    }
    return (
        <div data-theme="forest">
            {/* Open the modal using document.getElementById('ID').showModal() method */}
            <button className=" btn bg-indigo-500 rounded-lg rounded py-2 -pl-4 w-12 md:w-55 bg-red-200 text-red-600 flex text-xl  cursor-pointer"
                onClick={() => document.getElementById('my_modal_1').showModal()}>
                <span className="flex md:hidden"><LogOut /></span>
                <span className="hidden md:flex">Logout</span>
            </button>
            <dialog id="my_modal_1" className="modal">
                <div className="modal-box">
                    <h3 className="font-bold text-lg text-red-500">Are you sure </h3>
                    <p className="py-4"></p>
                    <div className="modal-action">
                        <form method="dialog">
                            <button className="btn" onClick={handleLogout}>Yes</button>
                            <button className="btn">No</button>
                        </form>
                    </div>
                </div>
            </dialog>
        </div>
    )
}

export default Modal