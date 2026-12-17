
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProviderListingById } from "@/services/providerListingApi";

export default function ListingDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id;

    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchListing = async () => {
            try {
                const data = await getProviderListingById(id);
                setListing(data);
            } catch (err) {
                console.error("Error fetching listing:", err);
                setError("Unable to load listing details.");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchListing();
        }
    }, [id]);

    if (loading) {
        return <p className="p-8">Loading listing details...</p>;
    }

    if (error) {
        return <p className="p-8 text-red-500">{error}</p>;
    }

    if (!listing) {
        return <p className="p-8">Listing not found.</p>;
    }

    return (
        <main className="max-w-3xl mx-auto p-8">

            {/* Back Button */}
            <div className="flex justify-start mb-4">
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-700 hover:bg-gray-100 transition"
                >
                    ← Back
                </button>
            </div>

            <h1 className="text-3xl font-bold mb-6">
                Service Details
            </h1>

            <div className="border rounded-xl p-6 shadow-sm">

                <h2 className="text-2xl font-bold">
                    {listing.providerName}
                </h2>

                <p className="text-gray-500 mt-2">
                    {listing.categoryName}
                </p>

                <p className="mt-5">
                    {listing.description}
                </p>

                <p className="text-xl font-bold mt-5">
                    Price: ₹{listing.price}
                </p>

                <button
                    onClick={() => router.push(`/marketplace/listings/${id}/book`)}
                    className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-white font-bold hover:bg-blue-700"
                >
                    Book Service
                </button>

            </div>
        </main>
    );
}
