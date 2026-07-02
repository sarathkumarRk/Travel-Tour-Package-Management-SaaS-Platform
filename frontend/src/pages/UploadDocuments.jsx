import { useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function UploadDocuments() {

    const [travelerId, setTravelerId] = useState("");

    const [file, setFile] = useState(null);

    const [loading, setLoading] = useState(false);

    async function uploadDocument(e) {

        e.preventDefault();

        if (!file) {

            alert("Please Select a File");

            return;

        }

        try {

            setLoading(true);

            const formData = new FormData();

            formData.append(
                "file",
                file
            );

            const response = await api.put(
                `/uploads/${travelerId}`,
                formData
            );

            alert(
                response.data.message
            );

            setTravelerId("");

            setFile(null);

            e.target.reset();

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Upload Failed"
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="flex justify-center py-10">

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 w-full max-w-md">

                    <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
                        Upload Traveler Document
                    </h2>

                    <form
                        onSubmit={uploadDocument}
                        className="space-y-5"
                    >

                        <input
                            type="number"
                            placeholder="Traveler ID"
                            value={travelerId}
                            onChange={(e) =>
                                setTravelerId(e.target.value)
                            }
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="file"
                            onChange={(e) =>
                                setFile(e.target.files[0])
                            }
                            className="w-full border border-red-400 rounded-lg px-4 py-2 file:bg-red-600 file:text-white file:border-0 file:px-4 file:py-2 file:rounded-lg file:mr-4 cursor-pointer"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition disabled:bg-red-300"
                        >

                            {
                                loading
                                    ? "Uploading..."
                                    : "Upload Document"
                            }

                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default UploadDocuments;