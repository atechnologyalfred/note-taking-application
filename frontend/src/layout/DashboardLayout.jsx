import { Outlet } from "react-router";
import SideLayout from "./SideLayout";

function DashboardLayout() {
    return (
        <div className="flex sm:gap-4 min-h-[100vh] bg-stone-100 sm:p-8 ">
            
            <SideLayout />
            <main className="flex-1 bg-slate-100 relative shadow-lg rounded ">
                <Outlet  />
            </main>
            </div>

    )
}

export default DashboardLayout