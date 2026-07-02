import { useEffect, useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function GuideDashboard() {

    const [stats, setStats] = useState({

        assigned_trips: 0,

        travelers: 0,

        ongoing_trips: 0,

        completed_trips: 0

    });

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            const response = await api.get(
                "/guide-dashboard/stats"
            );

            setStats(response.data);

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

            <div className="max-w-7xl mx-auto py-8 px-6">

                <h1 className="text-5xl font-bold text-center text-red-700 mb-10">

                    Guide Dashboard

                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                        <h2 className="text-red-600 text-3xl font-bold">

                            Assigned Trips

                        </h2>

                        <p className="text-5xl font-bold mt-6">

                            {stats.assigned_trips}

                        </p>

                    </div>

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                        <h2 className="text-red-600 text-3xl font-bold">

                            Travelers

                        </h2>

                        <p className="text-5xl font-bold mt-6">

                            {stats.travelers}

                        </p>

                    </div>

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                        <h2 className="text-red-600 text-3xl font-bold">

                            Ongoing Trips

                        </h2>

                        <p className="text-5xl font-bold mt-6">

                            {stats.ongoing_trips}

                        </p>

                    </div>

                    <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                        <h2 className="text-red-600 text-3xl font-bold">

                            Completed Trips

                        </h2>

                        <p className="text-5xl font-bold mt-6">

                            {stats.completed_trips}

                        </p>

                    </div>

                </div>

                <div className="mt-10 bg-white border-2 border-red-500 rounded-xl shadow-lg p-6">

                    <h2 className="text-2xl font-bold text-red-600 mb-6">

                        Guide Summary

                    </h2>

                    <div className="space-y-3">

                        <p>

                            <span className="font-semibold">

                                Assigned Trips :

                            </span>{" "}

                            {stats.assigned_trips}

                        </p>

                        <p>

                            <span className="font-semibold">

                                Travelers :

                            </span>{" "}

                            {stats.travelers}

                        </p>

                        <p>

                            <span className="font-semibold">

                                Ongoing Trips :

                            </span>{" "}

                            {stats.ongoing_trips}

                        </p>

                        <p>

                            <span className="font-semibold">

                                Completed Trips :

                            </span>{" "}

                            {stats.completed_trips}

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default GuideDashboard;