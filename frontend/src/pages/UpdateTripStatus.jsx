import { useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function UpdateTripStatus() {

    const [bookingId, setBookingId] = useState("");
    const [status, setStatus] = useState("");
    const [progress, setProgress] = useState("");

    async function updateProgress() {

        try {

            const response = await api.put(
                `/guides/progress/${bookingId}`,
                null,
                {
                    params: {
                        progress: progress
                    }
                }
            );

            alert(response.data.message);

            setProgress("");

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Update Progress"
            );

        }

    }

    async function updateStatus() {

        try {

            const response = await api.put(
                `/guides/status/${bookingId}`,
                null,
                {
                    params: {
                        status: status
                    }
                }
            );

            alert(response.data.message);

            setStatus("");

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Update Status"
            );

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="flex justify-center py-10">

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 w-full max-w-lg">

                    <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
                        Update Trip
                    </h2>

                    <input
                        type="number"
                        placeholder="Booking ID"
                        value={bookingId}
                        onChange={(e) =>
                            setBookingId(e.target.value)
                        }
                        className="w-full border border-red-400 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <input
                        type="text"
                        placeholder="Progress"
                        value={progress}
                        onChange={(e) =>
                            setProgress(e.target.value)
                        }
                        className="w-full border border-red-400 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <button
                        onClick={updateProgress}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition mb-6"
                    >
                        Update Progress
                    </button>

                    <input
                        type="text"
                        placeholder="Status"
                        value={status}
                        onChange={(e) =>
                            setStatus(e.target.value)
                        }
                        className="w-full border border-red-400 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <button
                        onClick={updateStatus}
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
                    >
                        Update Status
                    </button>

                </div>

            </div>

        </div>

    );

}

export default UpdateTripStatus;