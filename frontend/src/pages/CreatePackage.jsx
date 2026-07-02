import { useState } from "react";
import { useForm } from "react-hook-form";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function CreatePackage() {

    const {
        register,
        handleSubmit,
        reset
    } = useForm();

    const [loading, setLoading] = useState(false);

    async function onSubmit(data) {

        try {

            setLoading(true);

            // Upload Image
            const imageData = new FormData();

            imageData.append(
                "file",
                data.image[0]
            );

            const imageResponse = await api.post(
                "/uploads/package-image",
                imageData
            );

            // Create Package
            await api.post(
                "/packages",
                {
                    title: data.title,
                    destination: data.destination,
                    description: data.description,
                    duration: data.duration,
                    start_date: data.start_date,
                    end_date: data.end_date,
                    package_price: Number(data.package_price),
                    max_capacity: Number(data.max_capacity),
                    available_slots: Number(data.available_slots),
                    image_url: imageResponse.data.image_url
                }
            );

            alert("Package Created Successfully");

            reset();

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Create Package"
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="flex justify-center py-10">

                <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 w-full max-w-2xl">

                    <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
                        Create Package
                    </h2>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4"
                    >

                        <input
                            placeholder="Title"
                            {...register("title")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            placeholder="Destination"
                            {...register("destination")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <textarea
                            placeholder="Description"
                            rows="4"
                            {...register("description")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            placeholder="Duration"
                            {...register("duration")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <div className="grid grid-cols-2 gap-4">

                            <input
                                type="date"
                                {...register("start_date")}
                                className="border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                            />

                            <input
                                type="date"
                                {...register("end_date")}
                                className="border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                            />

                        </div>

                        <input
                            type="number"
                            placeholder="Package Price"
                            {...register("package_price")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="number"
                            placeholder="Max Capacity"
                            {...register("max_capacity")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="number"
                            placeholder="Available Slots"
                            {...register("available_slots")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />

                        <input
                            type="file"
                            accept="image/*"
                            {...register("image")}
                            className="w-full border border-red-400 rounded-lg px-4 py-2 file:bg-red-600 file:text-white file:border-0 file:px-4 file:py-2 file:rounded-lg file:mr-4 cursor-pointer"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition"
                        >
                            {
                                loading
                                    ? "Creating..."
                                    : "Create Package"
                            }
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default CreatePackage;