import { useEffect, useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function AdminDashboard() {

    const [stats, setStats] = useState({});
    const [revenue, setRevenue] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [trends, setTrends] = useState([]);

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            const statsResponse = await api.get("/dashboard/stats");

            const revenueResponse = await api.get("/dashboard/monthly-revenue");

            const destinationResponse = await api.get("/dashboard/popular-destinations");

            const trendResponse = await api.get("/dashboard/booking-trends");

            setStats(statsResponse.data);
            setRevenue(revenueResponse.data);
            setDestinations(destinationResponse.data);
            setTrends(trendResponse.data);

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Load Dashboard"
            );

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="max-w-6xl mx-auto p-8">

                <h2 className="text-4xl font-bold text-center text-red-700 mb-8">
                    Admin Dashboard
                </h2>

                {/* Statistics */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-6 text-center">
                        <h3 className="text-red-600 font-semibold text-lg">
                            Total Packages
                        </h3>
                        <p className="text-3xl font-bold mt-2">
                            {stats.total_packages}
                        </p>
                    </div>

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-6 text-center">
                        <h3 className="text-red-600 font-semibold text-lg">
                            Total Bookings
                        </h3>
                        <p className="text-3xl font-bold mt-2">
                            {stats.total_bookings}
                        </p>
                    </div>

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-6 text-center">
                        <h3 className="text-red-600 font-semibold text-lg">
                            Total Revenue
                        </h3>
                        <p className="text-3xl font-bold mt-2">
                            ₹ {stats.total_revenue}
                        </p>
                    </div>

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-6 text-center">
                        <h3 className="text-red-600 font-semibold text-lg">
                            Upcoming Tours
                        </h3>
                        <p className="text-3xl font-bold mt-2">
                            {stats.upcoming_tours}
                        </p>
                    </div>

                </div>

                {/* Monthly Revenue */}

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-6 mb-8">

                    <h3 className="text-2xl font-bold text-red-600 mb-4">
                        Monthly Revenue
                    </h3>

                    {
                        revenue.map((item, index) => (

                            <div
                                key={index}
                                className="flex justify-between border-b py-3"
                            >
                                <span>{item.date}</span>
                                <span className="font-semibold text-red-600">
                                    ₹ {item.total_revenue}
                                </span>
                            </div>

                        ))
                    }

                </div>

                {/* Popular Destinations */}

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-6 mb-8">

                    <h3 className="text-2xl font-bold text-red-600 mb-4">
                        Popular Destinations
                    </h3>

                    {
                        destinations.map((item, index) => (

                            <div
                                key={index}
                                className="flex justify-between border-b py-3"
                            >
                                <span>{item.destination}</span>

                                <span className="font-semibold">
                                    {item.total_bookings} Bookings
                                </span>

                            </div>

                        ))
                    }

                </div>

                {/* Booking Trends */}

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-6">

                    <h3 className="text-2xl font-bold text-red-600 mb-4">
                        Booking Trends
                    </h3>

                    {
                        trends.map((item, index) => (

                            <div
                                key={index}
                                className="flex justify-between border-b py-3"
                            >
                                <span>{item.booking_status}</span>

                                <span className="font-semibold">
                                    {item.total_bookings}
                                </span>

                            </div>

                        ))
                    }

                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;