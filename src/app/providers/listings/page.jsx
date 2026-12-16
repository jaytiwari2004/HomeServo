"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
getProviderListings,
deleteProviderListing
} from "@/services/providerListingApi";     

export default function ProviderListingsPage() {

    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");



    const handleDelete = async (listingId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this listing?"
        );
    
        if (!confirmed) return;
    
        try {
            await deleteProviderListing(listingId);
    
            setListings((previousListings) =>
                previousListings.filter(
                    (listing) => listing.id !== listingId
                )
            );
    
            alert("Listing deleted successfully!");
    
        } catch (err) {
            console.error("Error deleting listing:", err);
            alert("Failed to delete listing.");
        }
    };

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

    <div className="flex items-center justify-between w-full mb-6">

        <h1 className="text-2xl font-bold">
            My Service Listings
        </h1>

        <Link
            href="/providers/listings/create"
            className="bg-blue-700 hover:bg-blue-800 text-white px-3 py-2 rounded-lg font-semibold transition"
        >
            + Add New Service
        </Link>

    </div>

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

                        <button
    onClick={() => alert(`Edit listing ID: ${listing.id}`)}
    className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-3"
>
    Edit
</button>

<button
    onClick={() => handleDelete(listing.id)}
    className="bg-red-600 text-white px-4 py-2 rounded-lg mt-3 ml-3"
>
    Delete
</button>
                    </div>
                ))
            )}
        </main>
    );
}