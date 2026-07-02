import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "../components/ProtectedRoute";

import Login from "../pages/Login";
import Register from "../pages/Register";

import Packages from "../pages/Packages";
import CreatePackage from "../pages/CreatePackage";

import CreateBooking from "../pages/CreateBooking";
import BookingHistory from "../pages/BookingHistory";

import Travelers from "../pages/Travelers";
import UploadDocuments from "../pages/UploadDocuments";

import Payment from "../pages/Payment";
import PaymentSuccess from "../pages/PaymentSuccess";
import Refund from "../pages/Refund";

import AdminDashboard from "../pages/AdminDashboard";
import CustomerDashboard from "../pages/CustomerDashboard";
import GuideDashboard from "../pages/GuideDashboard";

import CreateGuide from "../pages/CreateGuide";
import AssignGuide from "../pages/AssignGuide";

import GuideTrips from "../pages/GuideTrips";
import GuideTravelers from "../pages/GuideTravelers";
import UpdateTripStatus from "../pages/UpdateTripStatus";

function AppRoutes() {

    return (

        <Routes>

            <Route
                path="/"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/packages"
                element={
                    <ProtectedRoute>
                        <Packages />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/create-package"
                element={
                    <ProtectedRoute>
                        <CreatePackage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/create-booking"
                element={
                    <ProtectedRoute>
                        <CreateBooking />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/booking-history"
                element={
                    <ProtectedRoute>
                        <BookingHistory />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/travelers"
                element={
                    <ProtectedRoute>
                        <Travelers />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/upload-document"
                element={
                    <ProtectedRoute>
                        <UploadDocuments />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/payment"
                element={
                    <ProtectedRoute>
                        <Payment />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/payment-success"
                element={
                    <ProtectedRoute>
                        <PaymentSuccess />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/refund"
                element={
                    <ProtectedRoute>
                        <Refund />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin"
                element={
                    <ProtectedRoute>
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/customer"
                element={
                    <ProtectedRoute>
                        <CustomerDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/guide"
                element={
                    <ProtectedRoute>
                        <GuideDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/create-guide"
                element={
                    <ProtectedRoute>
                        <CreateGuide />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/assign-guide"
                element={
                    <ProtectedRoute>
                        <AssignGuide />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/guide-trips"
                element={
                    <ProtectedRoute>
                        <GuideTrips />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/guide-travelers"
                element={
                    <ProtectedRoute>
                        <GuideTravelers />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/update-trip"
                element={
                    <ProtectedRoute>
                        <UpdateTripStatus />
                    </ProtectedRoute>
                }
            />

        </Routes>

    );

}

export default AppRoutes;