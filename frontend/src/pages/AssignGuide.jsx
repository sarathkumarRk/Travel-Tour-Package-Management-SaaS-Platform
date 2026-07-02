import { useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function AssignGuide() {

    const [packageId, setPackageId] = useState("");
    const [guideId, setGuideId] = useState("");

    async function assignGuide() {

        try {

            const response = await api.post(
                "/guides/assign",
                null,
                {
                    params: {
                        package_id: packageId,
                        guide_id: guideId
                    }
                }
            );

            alert(response.data.message);

            setPackageId("");
            setGuideId("");

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Assign Guide"
            );

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="flex justify-center items-center py-10">

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 w-full max-w-md">

                    <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
                        Assign Guide
                    </h2>

                    <input
                        type="number"
                        placeholder="Package ID"
                        value={packageId}
                        onChange={(e) =>
                            setPackageId(e.target.value)
                        }
                        className="w-full border border-red-400 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <input
                        type="number"
                        placeholder="Guide ID"
                        value={guideId}
                        onChange={(e) =>
                            setGuideId(e.target.value)
                        }
                        className="w-full border border-red-400 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <button
                        onClick={assignGuide}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
                    >
                        Assign Guide
                    </button>

                </div>

            </div>

        </div>

    );

}

export default AssignGuide;