import { useEffect, useState } from "react"
import { SendIcon } from 'lucide-react';
import { api } from "../../api/auth.api"
import { useAuth } from "../../../context/AuthContext"
import Bubbles from "../../components/Bubbles";
import { useParams } from "react-router";
function MessageAdmin() {
    const { id } = useParams();
    console.log(id)
    const [data, setData] = useState()
    const [content, setContent] = useState(null)
    const { user } = useAuth();

    const handleShow = async () => {
        try {
            const res = await api.get(`/admin/conversation/${id}`);
            const data = res.data;
            setData(data.data);
            console.log(res.data);
        } catch (err) {
            console.error(err.message)
        }
    }

    useEffect(() => {
        handleShow()
    }, [])

    // send message to admin
    const handleSend = async (e) => {
        try {
            e.preventDefault()
            const send = await api.post("/user/send-message", { content: content })
            handleShow()
            console.log(send);
            setContent(null)
        } catch (err) {
            console.err(err.message)
        }
    }





    return (
        <>
            <div className="bg-slate-100 shadow-lg p-2">
                <h1 className="text-sky-800 sm:text-3xl">
                    {user?.firstname} {user?.lastname} </h1>
                <p>
                    welcome to the chat room <span
                        className="italic tracking-widest text-slate-400 ml-120"><strong>Please message admin</strong></span>

                </p>
            </div>
            <div className="flex flex-col mt-8 justify-between min-h-[80%]">

                <div className="max-w-[70%]  md:max-w-full">
                    {data?.map((data, index) => <Bubbles message={data} key={index} />)}
                </div>

                <form className="flex px-10 mb-12 relative justify-center items-center" onSubmit={handleSend}>
                    <input type="text" placeholder="Send message"
                        className="border w-full rounded-lg p-2 bg-green-100 border-gray-400 focus:outline-none "
                        onChange={(e) => setContent(e.target.value)}>

                    </input>
                    <button className=" absolute right-10 bg-green-600 p-2 flex justify-center w-20 text-slate-200 rounded-lg cursor-pointer"><SendIcon /></button>
                </form>
            </div>


        </>
    )
}

export default MessageAdmin