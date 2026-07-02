import { useEffect, useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function GuideTrips() {

    const [trips, setTrips] = useState([]);

    useEffect(() => {

        getTrips();

    }, []);

    async function getTrips() {

        try {

            const response = await api.get(
                "/guides/trips"
            );

            setTrips(response.data);

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Load Trips"
            );

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="max-w-5xl mx-auto py-10 px-5">

                <h2 className="text-4xl font-bold text-center text-red-600 mb-8">
                    Assigned Trips
                </h2>

                {

                    trips.length === 0 ? (

                        <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                            <p className="text-lg font-semibold text-red-600">
                                No Assigned Trips Found.
                            </p>

                        </div>

                    ) : (

                        <div className="space-y-6">

                            {

                                trips.map((item) => (

                                    <div
                                        key={item.id}
                                        className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-6"
                                    >

                                        <h3 className="text-2xl font-bold text-red-600 mb-4">
                                            Trip #{item.id}
                                        </h3>

                                        <p className="mb-2">
                                            <span className="font-semibold">
                                                Package ID :
                                            </span>{" "}
                                            {item.package_id}
                                        </p>

                                        <p>
                                            <span className="font-semibold">
                                                Guide ID :
                                            </span>{" "}
                                            {item.guide_id}
                                        </p>

                                    </div>

                                ))

                            }

                        </div>

                    )

                }

            </div>

        </div>

    );

}

export default GuideTrips;