"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
//import { getBookingById } from "../../../services/bookingApi";
import { getBookingById, createReview } from "../../../services/bookingApi";

export default function BookingDetailsPage() {
    const params = useParams();
    const router = useRouter();

    const bookingId = params.id;

    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

const [rating, setRating] = useState(0);
const [comment, setComment] = useState("");
const [reviewLoading, setReviewLoading] = useState(false);
const [reviewMessage, setReviewMessage] = useState("");


    useEffect(() => {
        const loadBooking = async () => {
            try {
                const data = await getBookingById(bookingId);

                console.log("Booking Details:", data);

                setBooking(data);
            } catch (error) {
                console.error("Booking details error:", error);
                setError("Unable to load booking details.");
            } finally {
                setLoading(false);
            }
        };

        if (bookingId) {
            loadBooking();
        }
    }, [bookingId]);

    if (loading) {
        return (
            <main className="min-h-screen bg-zinc-50 flex items-center justify-center">
                <p className="text-zinc-500 font-semibold">
                    Loading booking...
                </p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="min-h-screen bg-zinc-50 flex items-center justify-center px-6">
                <div className="text-center">
                    <p className="text-red-500 font-semibold mb-4">
                        {error}
                    </p>

                    <button
                        onClick={() => router.back()}
                        className="px-5 py-3 rounded-xl bg-[#4e73df] text-white font-bold"
                    >
                        Go Back
                    </button>
                </div>
            </main>
        );
    }

    if (!booking) {
        return (
            <main className="min-h-screen bg-zinc-50 flex items-center justify-center">
                <p className="text-zinc-500">
                    Booking not found.
                </p>
            </main>
        );
    }

    const serviceName = booking.categoryName || "N/A";

    const servicePrice = booking.price ?? "N/A";


    const bookingDate = booking.bookingDate
        ? new Date(booking.bookingDate)
        : null;

    const formattedDate = bookingDate
        ? bookingDate.toLocaleDateString()
        : "N/A";

    const formattedTime = bookingDate
        ? bookingDate.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        })
        : "N/A";

    return (
        <main className="min-h-screen bg-zinc-50 px-6 py-10">
            <div className="max-w-3xl mx-auto">

                {/* Back */}
                <button
                    onClick={() => router.back()}
                    className="mb-6 text-zinc-500 hover:text-[#4e73df] font-semibold"
                >
                    ← Back to My Bookings
                </button>

                {/* Main Card */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-zinc-100">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

                        <div>
                            <p className="text-sm text-zinc-400 font-semibold">
                                Booking #{booking.id}
                            </p>

                            <h1 className="text-3xl font-black text-zinc-900 mt-1">
                                {serviceName === "N/A" ? "Service" : serviceName}
                            </h1>
                        </div>

                        <span
                            className={`inline-flex w-fit px-4 py-2 rounded-full text-sm font-bold ${booking.status === "PENDING"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : booking.status === "CONFIRMED"
                                        ? "bg-green-100 text-green-700"
                                        : booking.status === "COMPLETED"
                                            ? "bg-blue-100 text-blue-700"
                                            : booking.status === "CANCELLED"
                                                ? "bg-red-100 text-red-700"
                                                : "bg-zinc-100 text-zinc-700"
                                }`}
                        >
                            {booking.status}
                        </span>
                    </div>

                    {/* Booking Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* Service */}
                        <div className="rounded-2xl bg-zinc-50 p-5">
                            <p className="text-sm text-zinc-400 font-semibold mb-1">
                                Service
                            </p>

                            <p className="text-lg font-bold text-zinc-900">
                                {serviceName}
                            </p>
                        </div>

                        {/* Price */}
                        <div className="rounded-2xl bg-zinc-50 p-5">
                            <p className="text-sm text-zinc-400 font-semibold mb-1">
                                Service Price
                            </p>

                            <p className="text-lg font-bold text-zinc-900">
                                ₹{servicePrice}
                            </p>
                        </div>

                        {/* Provider */}
                        <div className="rounded-2xl bg-zinc-50 p-5">
                            <p className="text-sm text-zinc-400 font-semibold mb-1">
                                Service Provider
                            </p>

                            <p className="text-lg font-bold text-zinc-900">
                                {booking.providerName || "N/A"}
                            </p>

                            <p className="text-sm text-zinc-500 mt-1">
                                {booking.provider?.phone || ""}
                            </p>
                        </div>

                        {/* Customer */}
                        <div className="rounded-2xl bg-zinc-50 p-5">
                            <p className="text-sm text-zinc-400 font-semibold mb-1">
                                Customer
                            </p>

                            <p className="text-lg font-bold text-zinc-900">
                                {booking.customerName || "N/A"}
                            </p>

                            <p className="text-sm text-zinc-500 mt-1">
                                {booking.customer?.email || ""}
                            </p>
                        </div>

                        {/* Date */}
                        <div className="rounded-2xl bg-zinc-50 p-5">
                            <p className="text-sm text-zinc-400 font-semibold mb-1">
                                Booking Date
                            </p>

                            <p className="text-lg font-bold text-zinc-900">
                                {formattedDate}
                            </p>
                        </div>

                        {/* Time */}
                        <div className="rounded-2xl bg-zinc-50 p-5">
                            <p className="text-sm text-zinc-400 font-semibold mb-1">
                                Booking Time
                            </p>

                            <p className="text-lg font-bold text-zinc-900">
                                {formattedTime}
                            </p>
                        </div>
                    </div>

                    {/* Status Section */}
                    <div className="mt-8 rounded-2xl border border-zinc-200 p-5">
                        <p className="text-sm text-zinc-400 font-semibold mb-2">
                            Booking Status
                        </p>

                        <p className="text-lg font-bold text-zinc-900">
                            {booking.status}
                        </p>

                        {booking.status === "PENDING" && (
                            <p className="text-sm text-zinc-500 mt-2">
                                Your booking has been created and is waiting
                                for confirmation.
                            </p>
                        )}

                        {booking.status === "CONFIRMED" && (
                            <p className="text-sm text-zinc-500 mt-2">
                                Your booking has been confirmed by the service
                                provider.
                            </p>
                        )}

                        {booking.status === "COMPLETED" && (
                            <p className="text-sm text-zinc-500 mt-2">
                                This service booking has been completed.
                            </p>
                        )}

                        {booking.status === "CANCELLED" && (
                            <p className="text-sm text-zinc-500 mt-2">
                                This booking has been cancelled.
                            </p>
                        )}
                    </div>


{/* Review Section */}
{booking.status === "COMPLETED" && (
    <div className="mt-8 rounded-2xl border border-zinc-200 p-6">

        <h2 className="text-xl font-black text-zinc-900 mb-2">
            Rate Your Experience
        </h2>

        <p className="text-sm text-zinc-500 mb-4">
            Share your experience with this service provider.
        </p>

        {/* Star Rating */}
        <div className="flex gap-2 mb-5">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-3xl transition ${
                        star <= rating
                            ? "text-yellow-400"
                            : "text-zinc-300"
                    }`}
                >
                    ★
                </button>
            ))}
        </div>

        {/* Comment */}
        <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your experience..."
            rows={4}
            className="w-full border border-zinc-200 rounded-xl p-4 outline-none focus:border-[#4e73df]"
        />

        {/* Submit */}
        <button
            type="button"
            disabled={reviewLoading || rating === 0}
            onClick={async () => {
                try {
                    setReviewLoading(true);
                    setReviewMessage("");

                    await createReview({
                        bookingId: Number(booking.id),
                        rating,
                        comment
                    });

                    setReviewMessage("Review submitted successfully!");
                    setRating(0);
                    setComment("");

                } catch (error) {
                    setReviewMessage(
                        error.response?.data?.message ||
                        "Unable to submit review."
                    );
                } finally {
                    setReviewLoading(false);
                }
            }}
            className="mt-4 bg-[#4e73df] hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-bold"
        >
            {reviewLoading ? "Submitting..." : "Submit Review"}
        </button>

        {reviewMessage && (
            <p className="mt-3 text-sm font-semibold text-zinc-700">
                {reviewMessage}
            </p>
        )}

    </div>
)}


                </div>
            </div>
        </main>
    );
}