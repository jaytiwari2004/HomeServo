"use client";

import { useEffect, useState } from "react";
import { getAllCategories } from "@/services/categoryApi";
import { createProviderListing } from "@/services/providerListingApi";

export default function CreateListingPage() {

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");

    useEffect(() => {

        const fetchCategories = async () => {
            try {
                const data = await getAllCategories();

                console.log("Categories:", data);

                setCategories(data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();

    }, []);
const handleSubmit = async () => {
    try {
        const listingData = {
            categoryId: Number(selectedCategory),
            description: description,
            price: Number(price),
        };

        const response = await createProviderListing(listingData);

        console.log("Listing created:", response);

        alert("Listing created successfully!");

    } catch (error) {
        console.error("Error creating listing:", error);
        alert("Failed to create listing");
    }
};
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-6">
                Create Service Listing
            </h1>

            {loading ? (
                <p>Loading categories...</p>
            ) : (
                <select
    className="border rounded-lg p-3"
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
>
    
    <option value="">Select Category</option>

    {categories.map((category) => (
        <option key={category.id} value={category.id}>
            {category.name}
        </option>
    ))}
</select>

            )}
            <textarea
            className="border rounded-lg p-3 w-full mt-4"
            placeholder="Describe your service..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
        />
        <input
    type="number"
    className="border rounded-lg p-3 w-full mt-4"
    placeholder="Enter your service price (₹)"
    value={price}
    onChange={(e) => setPrice(e.target.value)}
    min="1"
/>
<button
    onClick={handleSubmit}
    className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-5"
>
    Create Listing
</button>
        </main>
    );
}