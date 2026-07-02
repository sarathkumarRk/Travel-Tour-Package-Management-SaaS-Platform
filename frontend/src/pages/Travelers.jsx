import { useState } from "react";
import { useForm } from "react-hook-form";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function Travelers() {

    const {
        register,
        handleSubmit,
        reset
    } = useForm();

    const [travelers, setTravelers] = useState([]);

    async function onSubmit(data) {

        try {

            await api.post(
                "/travelers",
                {
                    booking_id: Number(data.booking_id),
                    full_name: data.full_name,
                    age: Number(data.age),
                    passport_number: data.passport_number
                }
            );

            alert("Traveler Added Successfully");

            reset();

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Add Traveler"
            );

        }

    }

    async function getTravelers() {

        const bookingId = prompt(
            "Enter Booking ID"
        );

        if (!bookingId) return;

        try {

            const response = await api.get(
                `/travelers/${bookingId}`
            );

            setTravelers(
                response.data
            );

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

            <div className="max-w-5xl mx-auto py-10 px-5">

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8">

                    <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
                        Travelers
                    </h2>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4"
                    >

                        <input
                            type="number"
                            placeholder="Booking ID"
                            {...register("booking_id")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="text"
                            placeholder="Full Name"
                            {...register("full_name")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="number"
                            placeholder="Age"
                            {...register("age")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="text"
                            placeholder="Passport Number"
                            {...register("passport_number")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <button
                            type="submit"
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
                        >
                            Add Traveler
                        </button>

                    </form>

                    <button
                        onClick={getTravelers}
                        className="w-full mt-6 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
                    >
                        View Travelers
                    </button>

                </div>

                {

                    travelers.length > 0 && (

                        <div className="mt-8 space-y-5">

                            {

                                travelers.map((item) => (

                                    <div
                                        key={item.id}
                                        className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-6"
                                    >

                                        <h3 className="text-2xl font-bold text-red-600 mb-3">
                                            {item.full_name}
                                        </h3>

                                        <p className="mb-2">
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

    );

}

export default Travelers;