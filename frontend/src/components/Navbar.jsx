import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    function logout() {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        navigate("/");

    }

    return (

        <nav className="bg-red-600 text-white shadow-lg">

            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between">

                <h1 className="text-2xl font-bold">
                    Travel Booking
                </h1>

                <div className="flex flex-wrap gap-4 items-center">

                    {/* Customer */}

                    {role === "customer" && (

                        <>

                            <Link
                                to="/customer"
                                className="hover:text-red-200"
                            >
                                Dashboard
                            </Link>

                            <Link
                                to="/packages"
                                className="hover:text-red-200"
                            >
                                Packages
                            </Link>

                            <Link
                                to="/create-booking"
                                className="hover:text-red-200"
                            >
                                Book Tour
                            </Link>

                            <Link
                                to="/travelers"
                                className="hover:text-red-200"
                            >
                                Travelers
                            </Link>

                            <Link
                                to="/upload-document"
                                className="hover:text-red-200"
                            >
                                Upload Documents
                            </Link>

                            <Link
                                to="/payment"
                                className="hover:text-red-200"
                            >
                                Payment
                            </Link>

                            <Link
                                to="/booking-history"
                                className="hover:text-red-200"
                            >
                                Booking History
                            </Link>

                            <Link
                                to="/refund"
                                className="hover:text-red-200"
                            >
                                Refund
                            </Link>

                        </>

                    )}

                    {/* Guide */}

                    {role === "guide" && (

                        <>

                            <Link
                                to="/guide"
                                className="hover:text-red-200"
                            >
                                Dashboard
                            </Link>

                            <Link
                                to="/guide-trips"
                                className="hover:text-red-200"
                            >
                                Assigned Trips
                            </Link>

                            <Link
                                to="/guide-travelers"
                                className="hover:text-red-200"
                            >
                                Travelers
                            </Link>

                            <Link
                                to="/update-trip"
                                className="hover:text-red-200"
                            >
                                Update Trip
                            </Link>

                        </>

                    )}

                    {/* Admin */}

                    {role === "admin" && (

                        <>

                            <Link
                                to="/admin"
                                className="hover:text-red-200"
                            >
                                Dashboard
                            </Link>

                            <Link
                                to="/create-package"
                                className="hover:text-red-200"
                            >
                                Create Package
                            </Link>

                            <Link
                                to="/assign-guide"
                                className="hover:text-red-200"
                            >
                                Assign Guide
                            </Link>

                            <Link
                                to="/create-guide"
                                className="hover:text-red-200"
                            >
                                Create Guide
                            </Link>

                            <Link
                                to="/booking-history"
                                className="hover:text-red-200"
                            >
                                Manage Bookings
                            </Link>

                            <Link
                                to="/refund"
                                className="hover:text-red-200"
                            >
                                Refunds
                            </Link>

                        </>

                    )}

                    <button
                        onClick={logout}
                        className="bg-white text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-red-100"
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;