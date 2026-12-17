
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProviderListingById } from "@/services/providerListingApi";
import { createMarketplaceBooking } from "@/services/bookingApi";

export default function MarketplaceBookingPage() {
    const params = useParams();
    const listingId = params.id;
    const router = useRouter();

    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState("");
    const [bookingError, setBookingError] = useState("");

    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [bookingDate, setBookingDate] = useState("");
    const [bookingTime, setBookingTime] = useState("");

    const handleBooking = async () => {
        if (!bookingDate || !bookingTime) {
            setBookingError("Please select booking date and time");
            return;
        }

        const bookingDateTime = `${bookingDate}T${bookingTime}:00`;

        try {
            setSubmitting(true);
            setBookingError("");
            setSuccess("");

            const response = await createMarketplaceBooking(
                listingId,
                bookingDateTime
            );

            setSuccess(`Booking successful! Booking ID: ${response.id}`);

            // Redirect to homepage after 2 seconds
            setTimeout(() => {
                router.push("/");
            }, 2000);

        } catch (err) {
            console.error(err);
            setBookingError(
                err.response?.data?.message || "Unable to create booking"
            );
        } finally {
            setSubmitting(false);
        }
    };

    useEffect(() => {
        const fetchListing = async () => {
            try {
                const data = await getProviderListingById(listingId);
                setListing(data);
            } catch (err) {
                console.error(err);
                setError("Unable to load service details");
            } finally {
                setLoading(false);
            }
        };

        if (listingId) {
            fetchListing();
        }
    }, [listingId]);

    if (loading) {
        return <p>Loading service details...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!listing) {
        return <p>Service listing not found</p>;
    }

    return (
        <div className="max-w-2xl mx-auto p-6">

            <div className="flex justify-start mb-4">
                <button
                    onClick={() => router.back()}
                    className="border border-gray-300 rounded-lg px-4 py-2 font-semibold text-gray-700 hover:bg-gray-100 transition"
                >
                    ← Back
                </button>
            </div>

            <h1 className="text-2xl font-bold mb-6">
                Book Service
            </h1>

            <div className="border rounded-lg p-5 space-y-3">
                <h2 className="text-xl font-semibold">
                    {listing.categoryName}
                </h2>

                <p>Provider: {listing.providerName}</p>

                <p>Description: {listing.description}</p>

                <p className="font-bold">
                    Price: ₹{listing.price}
                </p>
            </div>

            <div className="border rounded-lg p-5 mt-6 space-y-4">
                <h2 className="text-xl font-semibold">
                    Select Booking Date & Time
                </h2>

                <div>
                    <label className="block mb-2">Booking Date</label>
                    <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => {
                            setBookingDate(e.target.value);
                            setBookingError("");
                        }}
                        min={new Date().toISOString().split("T")[0]}
                        className="border rounded p-2 w-full"
                    />
                </div>

                <div>
                    <label className="block mb-2">Booking Time</label>
                    <input
                        type="time"
                        value={bookingTime}
                        onChange={(e) => {
                            setBookingTime(e.target.value);
                            setBookingError("");
                        }}
                        className="border rounded p-2 w-full"
                    />
                </div>

                <button
                    onClick={handleBooking}
                    disabled={submitting || !!success}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                    {submitting
                        ? "Booking..."
                        : success
                            ? "Booking Confirmed"
                            : "Confirm Booking"}
                </button>

                {success && (
                    <p className="text-green-600 font-medium">
                        {success}
                        <br />
                        Redirecting to homepage...
                    </p>
                )}

                {bookingError && (
                    <p className="text-red-600 font-medium">
                        {bookingError}
                    </p>
                )}
            </div>
        </div>
    );
}
