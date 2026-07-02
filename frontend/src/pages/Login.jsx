import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import api from "../api/axios";

function Login() {

    const {
        register,
        handleSubmit
    } = useForm();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    async function onSubmit(data) {

        try {

            setLoading(true);

            const response = await api.post(
                "/auth/login",
                data
            );

            const token = response.data.access_token;

            localStorage.setItem(
                "token",
                token
            );

            const decoded = jwtDecode(token);

            const role = decoded.role;

            localStorage.setItem(
                "role",
                role
            );

            alert("Login Successful");

            if (role === "admin") {

                navigate("/admin");

            } else if (role === "guide") {

                navigate("/guide");

            } else {

                navigate("/customer");

            }

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Login Failed"
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-red-100">

            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-2 border-red-500">

                <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
                    Login
                </h2>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                >

                    <input
                        type="email"
                        placeholder="Email"
                        {...register("email")}
                        className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        {...register("password")}
                        className="w-full border border-red-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
                    >
                        {
                            loading
                                ? "Logging..."
                                : "Login"
                        }
                    </button>

                </form>

                <p className="text-center mt-5">

                    <Link
                        to="/register"
                        className="text-red-600 hover:underline font-medium"
                    >
                        Create Account
                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;