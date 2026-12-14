"use client";

import { useEffect, useState } from "react";
import { getProviderListings } from "@/services/providerListingApi";

export default function ProviderListingsPage() {

    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchListings = async () => {
            try {
                const data = await getProviderListings();
                setListings(data);
            } catch (err) {
                console.error("Error fetching listings:", err);
                setError("Unable to fetch your listings.");
            } finally {
                setLoading(false);
            }
        };

        fetchListings();
    }, []);

    if (loading) {
        return <p>Loading listings...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-6">
                My Service Listings
            </h1>

            {listings.length === 0 ? (
                <p>You have not created any listings yet.</p>
            ) : (
                listings.map((listing) => (
                    <div
                        key={listing.id}
                        className="border rounded-xl p-4 mb-4"
                    >
                        <h2 className="font-bold text-lg">
                            {listing.categoryName}
                        </h2>

                        <p>{listing.description}</p>

                        <p className="font-semibold mt-2">
                            Price: ₹{listing.price}
                        </p>
                    </div>
                ))
            )}
        </main>
    );
}