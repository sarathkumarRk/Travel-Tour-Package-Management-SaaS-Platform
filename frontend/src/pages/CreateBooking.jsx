import { useForm } from "react-hook-form";
import { useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function CreateBooking() {

    const {
        register,
        handleSubmit,
        reset
    } = useForm();

    const [loading, setLoading] = useState(false);

    async function onSubmit(data) {

        try {

            setLoading(true);

            await api.post(
                "/bookings",
                {
                    package_id: Number(data.package_id),
                    travelers_count: Number(data.travelers_count),
                    total_amount: Number(data.total_amount),
                    trip_start_date: data.trip_start_date
                }
            );

            alert("Booking Created Successfully");

            reset();

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Booking Failed"
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="flex justify-center items-center py-10">

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 w-full max-w-md">

                    <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
                        Create Booking
                    </h2>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4"
                    >

                        <input
                            type="number"
                            placeholder="Package ID"
                            {...register("package_id")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="number"
                            placeholder="Travelers Count"
                            {...register("travelers_count")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="number"
                            placeholder="Total Amount"
                            {...register("total_amount")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="date"
                            {...register("trip_start_date")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
                        >
                            {
                                loading
                                    ? "Booking..."
                                    : "Create Booking"
                            }
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default CreateBooking;