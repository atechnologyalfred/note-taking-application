export default function AuthLayout({children}) {
    return <div className="flex-1 flex min-h-screen
    justify-center items-center  " data-theme="dracula">
        <form className="flex flex-col gap-2 
        bg-white shadow-lg w-full max-w-md rounded-lg p-8" >
            {children}
        </form>
    </div>
}