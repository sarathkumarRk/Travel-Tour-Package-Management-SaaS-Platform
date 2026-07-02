import { useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function CreateGuide() {

    const [userId, setUserId] = useState("");
    const [specialization, setSpecialization] = useState("");

    async function createGuide() {

        try {

            const response = await api.post(
                "/guides/create",
                null,
                {
                    params: {
                        user_id: userId,
                        specialization: specialization
                    }
                }
            );

            alert(response.data.message);

            setUserId("");
            setSpecialization("");

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Create Guide"
            );

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="flex justify-center items-center py-10">

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 w-full max-w-md">

                    <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
                        Create Guide
                    </h2>

                    <input
                        type="number"
                        placeholder="User ID"
                        value={userId}
                        onChange={(e) =>
                            setUserId(e.target.value)
                        }
                        className="w-full border border-red-400 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <input
                        type="text"
                        placeholder="Specialization"
                        value={specialization}
                        onChange={(e) =>
                            setSpecialization(e.target.value)
                        }
                        className="w-full border border-red-400 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <button
                        onClick={createGuide}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
                    >
                        Create Guide
                    </button>

                </div>

            </div>

        </div>

    );

}

export default CreateGuide;