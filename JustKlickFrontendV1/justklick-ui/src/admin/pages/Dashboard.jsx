import { useEffect, useState } from "react";
import axios from "axios";

import {
    Users,
    Building2,
    MessageSquare,
    PhoneCall,
    IndianRupee,
    Bell,
    TrendingUp
} from "lucide-react";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    CartesianGrid
} from "recharts";

function Dashboard() {

    const [dashboardData, setDashboardData] = useState({
        total_users: 0,
        total_listings: 0,
        total_enquiries: 0,
        active_users: 0,
        inactive_users: 0,
    });

    useEffect(() => {

        fetchDashboardData();

    }, []);

    const fetchDashboardData = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/api/dashboard/"
            );

            setDashboardData(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const stats = [

        {
            title: "Total Users",
            value: dashboardData.total_users,
            icon: <Users size={22} />,
            color: "bg-blue-500",
            growth: "+12.5%"
        },

        {
            title: "Total Listings",
            value: dashboardData.total_listings,
            icon: <Building2 size={22} />,
            color: "bg-green-500",
            growth: "+8.3%"
        },

        {
            title: "Total Enquiries",
            value: dashboardData.total_enquiries,
            icon: <MessageSquare size={22} />,
            color: "bg-purple-500",
            growth: "+18.7%"
        },

        {
            title: "Contacted People",
            value: 245,
            icon: <PhoneCall size={22} />,
            color: "bg-pink-500",
            growth: "+14.2%"
        }

    ];

    const barData = [

        {
            name: "Users",
            value: dashboardData.total_users
        },

        {
            name: "Listings",
            value: dashboardData.total_listings
        },

        {
            name: "Enquiries",
            value: dashboardData.total_enquiries
        },

        {
            name: "Contacted",
            value: 245
        }

    ];

    const pieData = [

        {
            name: "Active",
            value: dashboardData.active_users
        },

        {
            name: "Inactive",
            value: dashboardData.inactive_users
        }

    ];

    const lineData = [

        {
            month: "Jan",
            users: 120
        },

        {
            month: "Feb",
            users: 200
        },

        {
            month: "Mar",
            users: 350
        },

        {
            month: "Apr",
            users: 500
        },

        {
            month: "May",
            users: 650
        },

        {
            month: "Jun",
            users: 800
        }

    ];

    const COLORS = [
        "#4f46e5",
        "#22c55e"
    ];

    return (

        <div className="space-y-8">

            {/* HEADER */}
            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-3xl font-bold text-gray-800">
                        Admin Dashboard
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Monitor platform performance and analytics
                    </p>

                </div>

                <div className="flex items-center gap-4">

                    <button className="bg-white border p-3 rounded-xl shadow-sm">

                        <Bell size={20} />

                    </button>

                    <img
                        src="https://i.pravatar.cc/50"
                        alt=""
                        className="w-12 h-12 rounded-full"
                    />

                </div>

            </div>

            {/* TOP CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                {stats.map((item, index) => (

                    <div
                        key={index}
                        className="bg-white rounded-2xl p-6 border shadow-sm hover:shadow-xl transition-all duration-300"
                    >

                        <div className="flex justify-between items-start">

                            <div>

                                <p className="text-sm text-gray-500 font-medium">
                                    {item.title}
                                </p>

                                <h2 className="text-3xl font-bold text-gray-800 mt-3">
                                    {item.value}
                                </h2>

                            </div>

                            <div className={`${item.color} text-white p-4 rounded-2xl`}>

                                {item.icon}

                            </div>

                        </div>

                        <div className="mt-5 flex items-center gap-2">

                            <span className="text-sm font-semibold text-green-500">
                                {item.growth}
                            </span>

                            <span className="text-sm text-gray-400">
                                vs last month
                            </span>

                        </div>

                    </div>

                ))}

            </div>

            {/* FIRST GRAPH ROW */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* BAR CHART */}
                <div className="bg-white rounded-2xl p-6 border shadow-sm">

                    <h2 className="text-lg font-semibold mb-5">
                        Platform Overview
                    </h2>

                    <ResponsiveContainer width="100%" height={300}>

                        <BarChart data={barData}>

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="value"
                                fill="#4f46e5"
                                radius={[8, 8, 0, 0]}
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

                {/* PIE CHART */}
                <div className="bg-white rounded-2xl p-6 border shadow-sm">

                    <h2 className="text-lg font-semibold mb-5">
                        User Status Distribution
                    </h2>

                    <ResponsiveContainer width="100%" height={300}>

                        <PieChart>

                            <Pie
                                data={pieData}
                                dataKey="value"
                                outerRadius={100}
                                label
                            >

                                {pieData.map((entry, index) => (

                                    <Cell
                                        key={index}
                                        fill={COLORS[index]}
                                    />

                                ))}

                            </Pie>

                            <Tooltip />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

            </div>

            {/* SECOND GRAPH ROW */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* LINE CHART */}
                <div className="bg-white rounded-2xl p-6 border shadow-sm">

                    <div className="flex items-center justify-between mb-5">

                        <h2 className="text-lg font-semibold">
                            Monthly User Growth
                        </h2>

                        <TrendingUp className="text-green-500" />

                    </div>

                    <ResponsiveContainer width="100%" height={300}>

                        <LineChart data={lineData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="month" />

                            <YAxis />

                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="users"
                                stroke="#4f46e5"
                                strokeWidth={3}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

                {/* REVENUE CARD */}
                <div className="bg-white rounded-2xl p-6 border shadow-sm">

                    <div className="flex justify-between items-center">

                        <div>

                            <p className="text-gray-500 text-sm">
                                Monthly Revenue
                            </p>

                            <h1 className="text-5xl font-bold mt-4 text-gray-800">
                                ₹45K
                            </h1>

                            <p className="text-green-500 mt-4 font-medium">
                                +18% this month
                            </p>

                        </div>

                        <div className="bg-green-100 p-5 rounded-2xl">

                            <IndianRupee
                                size={40}
                                className="text-green-600"
                            />

                        </div>

                    </div>

                    <div className="mt-8">

                        <div className="w-full bg-gray-200 h-4 rounded-full">

                            <div className="bg-green-500 h-4 rounded-full w-[70%]"></div>

                        </div>

                        <p className="text-sm text-gray-500 mt-2">
                            Revenue target achieved 70%
                        </p>

                    </div>

                </div>

            </div>

            {/* TABLE SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* RECENT USERS */}
                <div className="bg-white rounded-2xl p-6 border shadow-sm">

                    <div className="flex justify-between items-center mb-5">

                        <h2 className="text-lg font-semibold">
                            Recent Users
                        </h2>

                        <button className="text-indigo-600 text-sm">
                            View All
                        </button>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead>

                                <tr className="text-left border-b">

                                    <th className="pb-3">Name</th>

                                    <th className="pb-3">Status</th>

                                    <th className="pb-3">Date</th>

                                </tr>

                            </thead>

                            <tbody>

                                <tr className="border-b">

                                    <td className="py-4">Gowri Priya</td>

                                    <td className="text-green-500">
                                        Active
                                    </td>

                                    <td>Today</td>

                                </tr>

                                <tr className="border-b">

                                    <td className="py-4">Rahul</td>

                                    <td className="text-green-500">
                                        Active
                                    </td>

                                    <td>Yesterday</td>

                                </tr>

                                <tr>

                                    <td className="py-4">Sneha</td>

                                    <td className="text-red-500">
                                        Inactive
                                    </td>

                                    <td>2 Days Ago</td>

                                </tr>

                            </tbody>

                        </table>

                    </div>

                </div>

                {/* RECENT ENQUIRIES */}
                <div className="bg-white rounded-2xl p-6 border shadow-sm">

                    <div className="flex justify-between items-center mb-5">

                        <h2 className="text-lg font-semibold">
                            Recent Enquiries
                        </h2>

                        <button className="text-indigo-600 text-sm">
                            View All
                        </button>

                    </div>

                    <div className="space-y-4">

                        <div className="border rounded-xl p-4">

                            <h4 className="font-semibold">
                                Property Enquiry
                            </h4>

                            <p className="text-sm text-gray-500 mt-1">
                                User interested in premium apartment
                            </p>

                        </div>

                        <div className="border rounded-xl p-4">

                            <h4 className="font-semibold">
                                Callback Request
                            </h4>

                            <p className="text-sm text-gray-500 mt-1">
                                Customer requested a callback
                            </p>

                        </div>

                        <div className="border rounded-xl p-4">

                            <h4 className="font-semibold">
                                Listing Support
                            </h4>

                            <p className="text-sm text-gray-500 mt-1">
                                User asked about listing approval
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;