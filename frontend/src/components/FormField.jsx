export default function FormField({ title, type = "text", src, alt, value, onChange,
    placeholder, id, name }) {
    return <div className="flex flex-col gap-2">
        <label htmlFor={id}>{title}</label>
        <input
            type={type}
            placeholder={placeholder}
            id={id}
            value={value}
            src={src}
            alt={alt}
            name={name}
            onChange={onChange}
            className="border rounded-lg  
            border-gay-300 w-full focus:ring-2 focus:ring-blue-500 p-2
            focus:border-blue-500 text-slate-900"
        />
    </div>
}