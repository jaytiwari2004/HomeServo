"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getProviderListingById,updateProviderListing } from "@/services/providerListingApi";

export default function EditListingPage() {

    const [listing, setListing] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [description, setDescription] = useState("");
const [price, setPrice] = useState("");

    const params = useParams();

    const listingId = params.id;
    useEffect(() => {

    const fetchListing = async () => {
        try {
            const data = await getProviderListingById(listingId);

            console.log("Existing Listing:", data);

            setListing(data);
            setDescription(data.description);
setPrice(data.price);

        } catch (err) {
            console.error("Error fetching listing:", err);
            setError("Unable to fetch listing details.");
        } finally {
            setLoading(false);
        }
    };

    fetchListing();

}, [listingId]);


const handleUpdate = async () => {
    try {
        const listingData = {
            description: description,
            price: Number(price),
        };

        const response = await updateProviderListing(
            listingId,
            listingData
        );

        console.log("Updated Listing:", response);

        alert("Listing updated successfully!");

    } catch (err) {
        console.error("Error updating listing:", err);
        alert("Failed to update listing");
    }
};

    return (
    <main className="p-8">
        <h1 className="text-2xl font-bold mb-6">
            Edit Service Listing
        </h1>

        {loading ? (
            <p>Loading listing...</p>
        ) : error ? (
            <p>{error}</p>
        ) : listing ? (
            <div className="max-w-xl">

                <p className="mb-4">
                    Category: {listing.categoryName}
                </p>

                <textarea
                    className="border rounded-lg p-3 w-full"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                />

                <input
                    type="number"
                    className="border rounded-lg p-3 w-full mt-4"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    min="1"
                />
<button
    onClick={handleUpdate}
    className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-5"
>
    Update Listing
</button>
            </div>
        ) : (
            <p>Listing not found.</p>
        )}
    </main>
);
}