import { useAuth } from '../../context/AuthContext.jsx';
import {  navData } from "../utils/navData.js";
import { Outlet, NavLink } from 'react-router';
import { Menu, X } from "lucide-react";

const MainNav = () => {
    const {  isOpen, setIsOpen } = useAuth()

    return (
        <div className="  mx-center flex flex-col min-h-screen gap-3 min-h-screen"  >
            <nav className="flex justify-between 
              min-h-18  items-center px-4
            " data-theme="dracula">
                <div>
                    <NavLink
                        to="/"
                        className=" cursor-pointer">Note-taking-app</NavLink>
                </div>
                < ul className={`${isOpen ? "fixed top-0 left-0 right-0 mt-20  z-10 h-screen  bg-slate-400 p-5  flex flex-col gap-2 pl-4 pt-4 " :
                    " hidden md:flex  md:gap-4  "}   `}>

                            {navData.map(item => (
                                <NavLink className="border py-2 px-4 rounded"
                                    to={item.path} key={item.label} onClick={isOpen && (() => setIsOpen(!isOpen))}>{item.label}</NavLink>
                            ))}
                        
                    
                </ul>
                {!isOpen ? <Menu className=" z-20 md:hidden cursor-pointer " onClick={() => setIsOpen(!isOpen)} />
                    :
                    < X className=" z-20 cursor-pointer" onClick={() => setIsOpen(!isOpen)} />
                }
            </nav>
            <main className="flex-1 bg-stone-100 px-4" >
                <Outlet className="flex-1" />
            </main>

        </div>
    )
}
export default MainNav