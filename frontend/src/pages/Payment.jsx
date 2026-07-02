import { useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

function Payment() {

    const [bookingId, setBookingId] = useState("");

    const [loading, setLoading] = useState(false);

    async function makePayment() {

        try {

            setLoading(true);

            const response = await api.post(
                `/payments/${bookingId}`
            );

            // Redirect directly to Stripe Checkout
            window.location.href = response.data.payment_url;

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Payment Failed"
            );

        } finally {

            setLoading(false);

        }

    }

    async function completePayment() {

        try {

            setLoading(true);

            const response = await api.put(
                `/payments/${bookingId}/complete`
            );

            alert(
                response.data.message
            );

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Payment Failed"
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
                        Payment
                    </h2>

                    <input
                        type="number"
                        placeholder="Booking ID"
                        value={bookingId}
                        onChange={(e) =>
                            setBookingId(e.target.value)
                        }
                        className="w-full border border-red-400 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <button
                        onClick={makePayment}
                        disabled={loading}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition mb-4 disabled:bg-red-300"
                    >
                        {
                            loading
                                ? "Redirecting..."
                                : "Make Payment"
                        }
                    </button>

                    <button
                        onClick={completePayment}
                        disabled={loading}
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition disabled:bg-red-300"
                    >
                        {
                            loading
                                ? "Processing..."
                                : "Complete Payment"
                        }
                    </button>

                </div>

            </div>

        </div>

    );

}

export default Payment;