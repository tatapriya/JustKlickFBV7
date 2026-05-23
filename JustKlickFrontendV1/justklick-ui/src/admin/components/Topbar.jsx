import {
    Bell,
    Search
} from "lucide-react";

function Topbar() {

    return (

        <div className="bg-white h-20 px-8 flex items-center justify-between border-b">

            {/* LEFT */}
            <div>

                <h1 className="text-2xl font-bold text-gray-800">
                    Dashboard
                </h1>

                <p className="text-sm text-gray-500">
                    Welcome back, Admin 👋
                </p>

            </div>

            {/* CENTER SEARCH */}
            <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl w-[400px]">

                <Search
                    size={18}
                    className="text-gray-400"
                />

                <input
                    type="text"
                    placeholder="Search users, listings..."
                    className="bg-transparent outline-none ml-2 w-full"
                />

            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-6">

                <div className="relative">

                    <Bell className="text-gray-600" />

                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                        2
                    </span>

                </div>

                <div className="flex items-center gap-3">

                    <img
                        src="https://i.pravatar.cc/40"
                        alt=""
                        className="w-10 h-10 rounded-full"
                    />

                    <div>

                        <h4 className="font-semibold text-sm">
                            Admin User
                        </h4>

                        <p className="text-xs text-gray-500">
                            Super Admin
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Topbar;