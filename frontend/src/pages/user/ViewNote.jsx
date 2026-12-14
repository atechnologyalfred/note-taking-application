import { useParams } from "react-router"
import { api } from "../../api/auth.api";
import FormField from "../../components/FormField";
import AuthLayout from "../../layout/AuthLayout";
import Button from "../../components/Button";
import { useState } from "react";

function ViewNote() {
  const {id} = useParams();
  const [data, setData] = useState(null);
  const handleClick = async (e) => {
    e.preventDefault();
    const response = await api.get(`/my-note/${id}`);
    console.log(response.data);
    }
    console.log(id);
  return (

    <AuthLayout >
      <FormField
        title="Title of note:"
        placeholder="Title of note"
        id="title"
        name="title"
        value={data?.title}
        // onChange={handleChange}
      />
      <textarea className="border rounded-lg scrollbar-thin 
                scrollbar-thumb-slate-500 scrollbar-track-slate-200  
                    border-gay-300 w-full focus:ring-2 focus:ring-blue-500 p-2 
                    focus:border-blue-500 bg-white "
        rows='8'
        placeholder="Please enter your note "
        name="content"
        id="content"
        // onChange={handleData}
        value={data?.content}
      />
      <FormField
        type="file"
        
        accept="image/*"
        value={data?.image.url}
      />



      <Button style="bg-blue-500 text-bold text-white" onClick={handleClick}
        name="Create" />
    </AuthLayout >
        
  )
}

export default ViewNote