import { useEffect, useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function Packages() {

    const [packages, setPackages] = useState([]);

    useEffect(() => {

        getPackages();

    }, []);

    async function getPackages() {

        try {

            const response = await api.get(
                "/packages"
            );

            setPackages(response.data);

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to load packages."
            );

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="max-w-7xl mx-auto py-10 px-5">

                <h2 className="text-4xl font-bold text-center text-red-600 mb-10">
                    Tour Packages
                </h2>

                {

                    packages.length === 0 ? (

                        <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                            <p className="text-xl font-semibold text-red-600">
                                No Packages Available.
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                            {

                                packages.map((item) => (

                                    <div
                                        key={item.id}
                                        className="bg-white border-2 border-red-500 rounded-xl shadow-lg overflow-hidden"
                                    >

                                        <img
                                            src={item.image_url}
                                            alt={item.title}
                                            className="w-full h-56 object-cover"
                                        />

                                        <div className="p-5">

                                            <h3 className="text-2xl font-bold text-red-600 mb-3">
                                                {item.title}
                                            </h3>

                                            <p className="mb-2">
                                                <span className="font-semibold">
                                                    Destination :
                                                </span>{" "}
                                                {item.destination}
                                            </p>

                                            <p className="mb-2">
                                                <span className="font-semibold">
                                                    Description :
                                                </span>{" "}
                                                {item.description}
                                            </p>

                                            <p className="mb-2">
                                                <span className="font-semibold">
                                                    Duration :
                                                </span>{" "}
                                                {item.duration}
                                            </p>

                                            <p className="mb-2">
                                                <span className="font-semibold">
                                                    Start Date :
                                                </span>{" "}
                                                {item.start_date}
                                            </p>

                                            <p className="mb-2">
                                                <span className="font-semibold">
                                                    End Date :
                                                </span>{" "}
                                                {item.end_date}
                                            </p>

                                            <p className="mb-2">
                                                <span className="font-semibold">
                                                    Price :
                                                </span>{" "}
                                                <span className="text-red-600 font-bold">
                                                    ₹ {item.package_price}
                                                </span>
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Capacity :
                                                </span>{" "}
                                                {item.max_capacity}
                                            </p>

                                            <p className="mt-2">
                                                <span className="font-semibold">
                                                    Available Slots :
                                                </span>{" "}
                                                {item.available_slots}
                                            </p>

                                        </div>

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

export default Packages;