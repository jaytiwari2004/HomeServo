"use client";

import { useEffect, useState } from "react";
import { getAllCategories } from "@/services/categoryApi";
import { getListingsByCategory } from "@/services/providerListingApi";
import Link from "next/link";

export default function MarketplacePage() {

    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [providers, setProviders] = useState([]);
    const [providersLoading, setProvidersLoading] = useState(false);

    useEffect(() => {

        const fetchCategories = async () => {
            try {
                const data = await getAllCategories();

                console.log("Marketplace Categories:", data);

                setCategories(data);

            } catch (err) {
                console.error("Error fetching categories:", err);
                setError("Unable to load categories.");
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();

    }, []);

    useEffect(() => {

    if (!selectedCategory) {
        setProviders([]);
        return;
    }

    const fetchProviders = async () => {
        try {
            setProvidersLoading(true);

            const data = await getListingsByCategory(selectedCategory);

            console.log("Category Providers:", data);

            setProviders(data);

        } catch (err) {
            console.error("Error fetching providers:", err);
        } finally {
            setProvidersLoading(false);
        }
    };

    fetchProviders();

}, [selectedCategory]);
   return (
    <main className="p-8">

        <h1 className="text-2xl font-bold mb-6">
            Explore Services
        </h1>

        {loading ? (
            <p>Loading categories...</p>
        ) : error ? (
            <p>{error}</p>
        ) : (
            categories.map((category) => (
                <div
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`border rounded-xl p-4 mb-4 cursor-pointer ${
                        selectedCategory === category.id
                            ? "border-blue-600 bg-blue-50"
                            : "hover:border-gray-400"
                    }`}
                >
                    <h2 className="font-bold text-lg">
                        {category.name}
                    </h2>
                </div>
            ))
        )}

        {selectedCategory && (
            <section className="mt-8">

                <h2 className="text-xl font-bold mb-4">
                    Available Service Providers
                </h2>

                {providersLoading ? (
                    <p>Loading providers...</p>
                ) : providers.length === 0 ? (
                    <p>No providers available in this category.</p>
                ) : (
                    providers.map((provider) => (
                        <div
                            key={provider.id}
                            className="border rounded-xl p-5 mb-4"
                        >
                            <h3 className="font-bold text-lg">
                                {provider.providerName}
                            </h3>

                            <p className="text-gray-600">
                                {provider.categoryName}
                            </p>

                            <p className="mt-2">
                                {provider.description}
                            </p>

                            <p className="font-semibold mt-2">
                                Price: ₹{provider.price}
                            </p>
                            <Link href={`/marketplace/listings/${provider.id}`}>
    View Details
</Link>
                        </div>
                    ))
                )}

            </section>
        )}

    </main>
);
}