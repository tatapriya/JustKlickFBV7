import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function AdminLayout() {

    return (

        <div className="flex bg-[#f5f7fb] min-h-screen">

            {/* SIDEBAR */}
            <Sidebar />

            {/* MAIN SECTION */}
            <div className="flex-1 flex flex-col">

                {/* TOPBAR */}
                <Topbar />

                {/* PAGE CONTENT */}
                <main className="p-6">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}

export default AdminLayout;