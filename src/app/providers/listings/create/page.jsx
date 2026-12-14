"use client";

import { useEffect, useState } from "react";
import { getAllCategories } from "@/services/categoryApi";

export default function CreateListingPage() {

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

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

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-6">
                Create Service Listing
            </h1>

            {loading ? (
                <p>Loading categories...</p>
            ) : (
                <select className="border rounded-lg p-3">
                    <option value="">Select Category</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            )}
        </main>
    );
}