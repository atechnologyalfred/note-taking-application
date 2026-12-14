
function Button({ style, onClick, name="Submit" }) {
    return (
        <div>
            <button type="submit"
                className={`${style} flex mx-auto ring-4 ring-blue-100 rounded-lg 
                px-4 py-2  mt-4  cursor-pointer `} onClick={onClick}>{name}</button>
        </div>
    )
}

export default Button