import { useState, useEffect } from "react";
import { api } from "../../api/auth.api";
import { NavLink } from "react-router";

const ViewMessage = () => {
    const [data, setData] = useState(null)
    const handleChat = async () => {
        try {
            const conversations = await api.get("/admin/conversations");
            setData(conversations.data.data)
        } catch (err) {
            console.error(err.message)
        }
    }

    useEffect(() => {
        handleChat()
    }, [])

    return (
        <>
            <div className="flex flex-col gap-4 w-full p-6 ">
                {data?.map(data => <NavLink to={`/admin/conversation/${data._id}`}
                className="bg-slate-200 rounded-lg text-slate-900 px-6 py-2">
                    <h2>{data?.user.firstnamae}{data?.user.lastname}</h2>
                    <p>{data?.lastMessage.content}</p>
                    <p>{data?.lastMessageAt}</p>

                </NavLink>)}
            </div>
        </>
    )
}
export default ViewMessage;