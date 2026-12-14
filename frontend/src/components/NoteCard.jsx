import { NavLink } from "react-router"
import Modal from "./Modal";
import { useAuth } from "../../context/AuthContext";

function NoteCard({ note }) {
    const { isOpen, setIsOpen } = useAuth()
    const date = new Date(note.createdAt);
    const handleEdit = (e) => {
        e.preventDefault();
        setIsOpen(true)
    }

    const handleDelete = (e) => {
        e.preventDefault();
        alert("delete");
    }
    return (
        <>
        {isOpen && <Modal />}
        <NavLink to={`details-page/${note._id}`}
            className="card bg-base-100 shadow-sm hover:scale-101 duration-600 transition-transform"
            data-theme="forest"
        >
            <figure>
                <img
                    src={note.image?.url}
                    alt="Shoes" className="w-full max-h-50 mt-2"
                />
            </figure>
            <div className="card-body h-55">
                <h2 className="card-title">
                    {note.title}
                    <div className="badge badge-secondary">{date.toLocaleDateString()}</div>
                </h2>
                <p>{note.content.slice(0, 140)}</p>
                <div className="card-actions justify-end">
                    <div className="badge badge-outline " onClick={handleEdit}>Edit</div>
                    <div className="badge badge-outline " onClick={handleDelete}>Delete</div>
                </div>
            </div>
            </NavLink>
            </>

    )
}

export default NoteCard