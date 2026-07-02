import { useEffect, useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function CustomerDashboard() {

    const [stats, setStats] = useState({
        total_bookings: 0,
        total_travelers: 0,
        total_paid: 0,
        upcoming_trips: 0
    });

    useEffect(() => {

        loadDashboard();

    }, []);

    useEffect(() => {

        console.log("Current Stats :", stats);

    }, [stats]);

    async function loadDashboard() {

        try {

            const { data } = await api.get(
                "/customer-dashboard/stats"
            );

            console.log("API Response :", data);

            setStats({
                total_bookings: data.total_bookings,
                total_travelers: data.total_travelers,
                total_paid: data.total_paid,
                upcoming_trips: data.upcoming_trips
            });

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.detail ||
                "Failed to Load Dashboard"
            );

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="max-w-7xl mx-auto py-8 px-6">

                <h1 className="text-5xl font-bold text-center text-red-700 mb-10">
                    Customer Dashboard
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                        <h2 className="text-red-600 text-3xl font-bold">
                            Total Bookings
                        </h2>

                        <p className="text-5xl font-bold mt-6">
                            {stats.total_bookings}
                        </p>

                    </div>

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                        <h2 className="text-red-600 text-3xl font-bold">
                            Travelers
                        </h2>

                        <p className="text-5xl font-bold mt-6">
                            {stats.total_travelers}
                        </p>

                    </div>

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                        <h2 className="text-red-600 text-3xl font-bold">
                            Total Paid
                        </h2>

                        <p className="text-4xl font-bold mt-6">
                            ₹ {stats.total_paid}
                        </p>

                    </div>

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                        <h2 className="text-red-600 text-3xl font-bold">
                            Upcoming Trips
                        </h2>

                        <p className="text-5xl font-bold mt-6">
                            {stats.upcoming_trips}
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default CustomerDashboard;