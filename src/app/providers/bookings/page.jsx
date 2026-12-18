
"use client";

import { useEffect, useState } from "react";
import {
    getProviderBookings,
    updateBookingStatus
} from "@/services/bookingApi";
import { getProviderReviews } from "../../../services/reviewApi";

export default function ProviderBookingsPage() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
const [reviews, setReviews] = useState([]);
    
    
const handleStatusUpdate = async (bookingId, status) => {
    try {
        const updatedBooking = await updateBookingStatus(bookingId, status);

        setBookings((prevBookings) =>
            prevBookings.map((booking) =>
                booking.id === bookingId ? updatedBooking : booking
            )
        );
    } catch (error) {
        console.error("Status update failed:", error);
        alert(error.response?.data?.message || "Unable to update booking status.");
    }
};

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const data = await getProviderBookings();
                setBookings(data);

                try {
                    const reviewData = await getProviderReviews();
                    setReviews(reviewData);
                } catch (error) {
                    console.error("Failed to load reviews:", error);
                }
            } catch (err) {
                console.error("Error fetching bookings:", err);
                setError("Unable to load bookings.");
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    if (loading) {
        return (
            <p className="p-8 text-center">
                Loading bookings...
            </p>
        );
    }

    if (error) {
        return (
            <p className="p-8 text-center text-red-500">
                {error}
            </p>
        );
    }

    return (
        <main className="min-h-screen bg-zinc-50 p-8">
            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold mb-8">
                    Booking Management
                </h1>

                {bookings.length === 0 ? (
                    <p className="text-gray-500">
                        No bookings received yet.
                    </p>
                ) : (
                    <div className="grid gap-6">

                        {bookings.map((booking) => {
                            const review = reviews.find(
                                (item) => item.bookingId === booking.id
                            );

                            return (
                            <div
                                key={booking.id}
                                className="bg-white border rounded-xl p-6 shadow-sm"
                            >
                                {/* Header */}
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-xl font-bold">
                                        Booking #{booking.id}
                                    </h2>

                                    <div className="flex flex-col items-end">
                                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            {booking.status}
                                        </span>

                                        {booking.status === "COMPLETED" && review && (
                                            <div className=" p-3 bg-gray-50 border rounded-lg mt-2">
                                                <p className="font-semibold text-gray-800">
                                                    Customer Rating: {"⭐".repeat(review.rating)} ({review.rating}/5)
                                                </p>

                                                <p className="text-gray-600 text-sm ">
                                                    {review.comment || "No comment provided"}
                                                </p>

                                              
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Booking Details */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    <div>
                                        <p className="text-gray-500 text-sm">
                                            Service
                                        </p>
                                        <p className="font-semibold">
                                            {booking.categoryName || "N/A"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-gray-500 text-sm">
                                            Service Price
                                        </p>
                                        <p className="font-semibold">
                                            ₹{booking.price ?? "N/A"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-gray-500 text-sm">
                                            Customer
                                        </p>
                                        <p className="font-semibold">
                                            {booking.customerName || "N/A"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-gray-500 text-sm">
                                            Booking Date & Time
                                        </p>
                                        <p className="font-semibold">
                                            {booking.bookingDate
                                                ? new Date(booking.bookingDate).toLocaleString()
                                                : "N/A"}
                                        </p>
                                    </div>


{booking.status === "PENDING" && (
    <div className="flex gap-3 mt-6">
        <button
            onClick={() => handleStatusUpdate(booking.id, "CONFIRMED")}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
        >
            Accept
        </button>

        <button
            onClick={() => handleStatusUpdate(booking.id, "CANCELLED")}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
        >
            Reject
        </button>
    </div>
)}

{booking.status === "CONFIRMED" && (
    <div className="mt-6">
        <button
            onClick={() => handleStatusUpdate(booking.id, "COMPLETED")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
            Mark as Completed
        </button>
    </div>
)}

                                </div>
                            </div>
                            );
                        })}

                    </div>
                )}
            </div>
        </main>
    );
}
