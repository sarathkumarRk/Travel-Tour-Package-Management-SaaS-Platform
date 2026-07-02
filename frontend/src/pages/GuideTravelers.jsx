import { useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function GuideTravelers() {

    const [bookingId, setBookingId] = useState("");
    const [travelers, setTravelers] = useState([]);

    async function loadTravelers() {

        try {

            const response = await api.get(
                `/guides/travelers/${bookingId}`
            );

            setTravelers(response.data);

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Load Travelers"
            );

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="max-w-4xl mx-auto py-10 px-5">

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8">

                    <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
                        Guide Travelers
                    </h2>

                    <div className="flex flex-col md:flex-row gap-4 mb-8">

                        <input
                            type="number"
                            placeholder="Booking ID"
                            value={bookingId}
                            onChange={(e) =>
                                setBookingId(e.target.value)
                            }
                            className="flex-1 border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <button
                            onClick={loadTravelers}
                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition"
                        >
                            View Travelers
                        </button>

                    </div>

                    {

                        travelers.length === 0 ? (

                            <p className="text-center text-gray-600">
                                No Travelers Found.
                            </p>

                        ) : (

                            <div className="space-y-5">

                                {

                                    travelers.map((item) => (

                                        <div
                                            key={item.id}
                                            className="border border-red-300 rounded-lg p-5 bg-red-50"
                                        >

                                            <h3 className="text-xl font-bold text-red-600 mb-2">
                                                {item.full_name}
                                            </h3>

                                            <p>
                                                <span className="font-semibold">
                                                    Age :
                                                </span>{" "}
                                                {item.age}
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Passport :
                                                </span>{" "}
                                                {item.passport_number}
                                            </p>

                                        </div>

                                    ))

                                }

                            </div>

                        )

                    }

                </div>

            </div>

        </div>

    );

}

export default GuideTravelers;