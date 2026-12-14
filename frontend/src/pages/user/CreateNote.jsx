import FormField from "../../components/FormField.jsx";
import AuthLayout from "../../layout/AuthLayout.jsx";
import Button from "../../components/Button.jsx";
import { useState } from "react";
import { replace, useNavigate } from 'react-router';
import { api } from "../../api/auth.api.js";


function CreateNote() {
    const navigate = useNavigate()
    const [note, setNote] = useState({
        title: "",
        content: "",
    })
    const [image, setImage] = useState(null)

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        e.preventDefault();
        const { name, value } = e.target;
        setNote((prev) => ({
            ...prev,
            [name]: value
        }))

    }
    const handleFile = (e) => {
        e.preventDefault()
        const file = e.target.files[0];
        if (file) {
            setImage(file)
        }
    }


    const handleClick = async (e) => {
        try {
            e.preventDefault();
            setLoading(true)
            setError("")
            const formData = new FormData();
            formData.append("title", note.title);
            formData.append("content", note.content);
            if (image) {
                formData.append("image", image)
            }
            const response = await api.post("/create-note", formData)
            const data = response.data;
            setNote("")
            console.log(data);
            setSuccess(true)
            setTimeout(() => {
                navigate("/user/dashboard", replace)
            }, 2000)


        } catch (error) {
            console.log(error.message)
            setError(error.response.data.message || "Failed to register");
        } finally {
            setLoading(false)
        }
    }






    return (
        <div className="h-[100%] w-full ">

            {loading && <div
                className="absolute min-h-screen left-1/2 top-1/2 flex">
                <div
                    className="border-2 border-slate-400 rounded-full border-t-green-800 
    animate-spin w-6 h-6 md:w-8 md:h-8"></div>
            </div >
            }
            {error && <div
                className="absolute 
                font-light text-red-500 top-1/2 backdrop:bg-stone-500 italic min-h-screen left-1/2  flex">
                {error}
            </div >
            }
            {success && <div
                className="absolute font-light text-red-500 top-10 italic min-h-screen left-1/2  flex">
                "Note created Sucessfully"

            </div >
            }




            <AuthLayout >
                <FormField
                    title="Title of note:"
                    placeholder="Title of note"
                    id="title"
                    name="title"
                    onChange={handleChange}
                />
                <textarea className="border rounded-lg scrollbar-thin 
                scrollbar-thumb-slate-500 scrollbar-track-slate-200 border-1 
                    border-gray-600 w-full focus:ring-2 focus:ring-blue-500 p-2
                    text-slate-800
                    focus:border-blue-500 bg-white "
                    rows='8'
                    placeholder="Please enter your note "
                    name="content"
                    id="content"
                    onChange={handleChange}
                />
                <FormField
                    type="file"
                    onChange={handleFile}
                    accept="image/*"
                />



                <Button style="bg-blue-500 text-bold text-white" onClick={handleClick}
                    name="Create" />
            </AuthLayout >
        </div>
    )
}

export default CreateNote