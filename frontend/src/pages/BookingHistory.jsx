import { useEffect, useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function BookingHistory() {

    const [bookings, setBookings] = useState([]);

    const role = localStorage.getItem("role");

    useEffect(() => {

        getBookings();

    }, []);

    async function getBookings() {

        try {

            const url =
                role === "admin"
                    ? "/bookings/admin/all"
                    : "/bookings";

            const response = await api.get(url);

            setBookings(response.data);

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Load Bookings"
            );

        }

    }

    async function cancelBooking(id) {

        try {

            const response = await api.put(
                `/bookings/${id}/cancel-request`
            );

            alert(response.data.message);

            getBookings();

        } catch (error) {

            alert(
                error.response?.data?.detail
            );

        }

    }

    async function sendReminder(id) {

        try {

            const response = await api.post(
                `/bookings/${id}/trip-reminder`
            );

            alert(response.data.message);

        } catch (error) {

            alert(
                error.response?.data?.detail
            );

        }

    }

    return (

        <div className="min-h-screen bg-red-100">

            <Navbar />

            <div className="max-w-5xl mx-auto py-10 px-5">

                <h2 className="text-4xl font-bold text-center text-red-600 mb-8">

                    {
                        role === "admin"
                            ? "Manage Bookings"
                            : "Booking History"
                    }

                </h2>

                {

                    bookings.length === 0 ?

                    (

                        <div className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-8 text-center">

                            <p className="text-xl font-semibold text-red-600">

                                No Bookings Found.

                            </p>

                        </div>

                    )

                    :

                    (

                        <div className="space-y-6">

                            {

                                bookings.map((item) => (

                                    <div
                                        key={item.id}
                                        className="bg-white border-2 border-red-500 rounded-xl shadow-lg p-6"
                                    >

                                        <h3 className="text-2xl font-bold text-red-600 mb-4">

                                            Booking #{item.id}

                                        </h3>

                                        <div className="space-y-2">

                                            <p>
                                                <span className="font-semibold">
                                                    Package ID :
                                                </span>{" "}
                                                {item.package_id}
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Customer ID :
                                                </span>{" "}
                                                {item.customer_id}
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Travelers :
                                                </span>{" "}
                                                {item.travelers_count}
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Total Amount :
                                                </span>{" "}
                                                ₹ {item.total_amount}
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Trip Date :
                                                </span>{" "}
                                                {item.trip_start_date}
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Booking Status :
                                                </span>{" "}
                                                <span className="text-red-600 font-semibold">
                                                    {item.booking_status}
                                                </span>
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Payment Status :
                                                </span>{" "}
                                                <span className="text-red-600 font-semibold">
                                                    {item.payment_status}
                                                </span>
                                            </p>

                                        </div>

                                        {

                                            role === "customer" && (

                                                <div className="flex flex-wrap gap-4 mt-6">

                                                    <button
                                                        onClick={() => sendReminder(item.id)}
                                                        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
                                                    >
                                                        Send Reminder
                                                    </button>

                                                    <button
                                                        onClick={() => cancelBooking(item.id)}
                                                        className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
                                                    >
                                                        Cancel Booking
                                                    </button>

                                                </div>

                                            )

                                        }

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

export default BookingHistory;