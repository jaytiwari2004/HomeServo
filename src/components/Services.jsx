"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";

import { getAllCategories } from '../services/categoryApi';

const Services = () => {

    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState(null);
    const [showAll, setShowAll] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const imageMap = {
        "ac repair": "/AC Repair.png",
        "plumbing": "/plumbing.png",
        "plumber": "/Plumber.png",
        "electrician": "/Electrician.png",
        "electricity": "/Electrician.png",
        "home service": "/Home cleaning.png",
        "home services": "/Home cleaning.png",
        "home cleaning": "/Home cleaning.png",
        "cleaning": "/cleaning.png",
        "painting": "/painting.png",
        "carpenter": "/Carpenter.png",
        "handcraft": "/Carpenter.png",
        "mechanic": "/pro2.png",
        "appliance repair": "/Appliance Repair.png",
        "pest control": "/Pest control.png",
    };

    useEffect(() => {
        const loadServices = async () => {
            try {
                const data = await getAllCategories();
                setCategories(data);
            } catch (error) {
                console.error(error);
                setError("Unable to load services");
            }
        };

        loadServices();
    }, []);

    useEffect(() => {
        const handleServiceSearch = (event) => {
            const query = event.detail?.trim();
            if (!query) return;

            setSearchTerm(query);
            setActiveCategory(null);
            setShowAll(false);
        };

        window.addEventListener("homeservo:service-search", handleServiceSearch);
        return () => window.removeEventListener("homeservo:service-search", handleServiceSearch);
    }, []);

    const normalizedSearch = searchTerm.toLowerCase().trim();
    const searchAliases = {
        "home care": "home",
        "home service": "home",
        "electricity": "electric",
        "plumber": "plumb",
        "handcraft": "carpenter",
    };
    const categorySearch = searchAliases[normalizedSearch] || normalizedSearch;
    const searchWords = categorySearch.split(/\s+/).filter((word) => word !== "service" && word !== "services");
    const searchedCategory = searchTerm
        ? categories.find((category) => {
            const categoryName = category.name.toLowerCase();
            return categoryName.includes(categorySearch)
                || (searchWords.length > 0 && searchWords.every((word) => categoryName.includes(word)));
        })
        : null;
    const filteredCategories = searchTerm
        ? (searchedCategory ? [searchedCategory] : [])
        : activeCategory === null
            ? categories
            : categories.filter((category) => category.id === activeCategory.id);
    const visibleCategories = showAll
        ? filteredCategories
        : filteredCategories.slice(0, 4);

    return (
        <section id="featured-services" className="mx-auto max-w-6xl scroll-mt-24 border-b border-zinc-100 px-4 py-12 sm:px-6">
            <h2 className="mb-8 text-4xl font-black tracking-tight text-zinc-900">
                Featured Service
            </h2>

            {error && (
                <p className="mb-6 text-red-500">
                    {error}
                </p>
            )}

            <div className="mb-12 flex flex-wrap gap-2.5">
                <button
                    type="button"
                    onClick={() => {
                        setSearchTerm("");
                        setActiveCategory(null);
                        setShowAll(false);
                    }}
                    className={`rounded-full border px-6 py-2 text-[13px] font-bold transition-all ${activeCategory === null && !searchTerm
                        ? "border-[#4e73df] bg-[#4e73df] text-white"
                        : "border-zinc-100 bg-white text-zinc-500 hover:border-[#4e73df] hover:text-[#4e73df]"
                        }`}
                >
                    All
                </button>
                {categories.map((category) => (
                    <button
                        type="button"
                        key={category.id}
                        onClick={() => {
                            setSearchTerm("");
                            setActiveCategory(category);
                            setShowAll(false);
                        }}
                        className={`rounded-full border px-6 py-2 text-[13px] font-bold transition-all ${(activeCategory?.id ?? searchedCategory?.id) === category.id
                            ? "border-[#4e73df] bg-[#4e73df] text-white"
                            : "border-zinc-100 bg-white text-zinc-500 hover:border-[#4e73df] hover:text-[#4e73df]"
                            }`}
                    >
                        {category.name}
                    </button>
                ))}
            </div>

            {visibleCategories.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {visibleCategories.map((category) => (
                        <div
                            key={category.id}
    onClick={() => {
        const user = localStorage.getItem("user");

        if (!user) {
            router.push("/login");
            return;
        }

        router.push(`/marketplace?categoryId=${category.id}`);
    }}
    className="group cursor-pointer overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
>
                            <div className="relative h-44 overflow-hidden">
                                <Image
                                    src={imageMap[category.name.toLowerCase()] || "/hero.png"}
                                    alt={category.name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>

                            <div className="p-4">
                                <h3 className="text-lg font-bold text-zinc-900 transition-colors group-hover:text-blue-600">
                                    {category.name}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            ) : searchTerm && categories.length > 0 ? (
                <p className="py-12 text-center text-zinc-500">
                    No service category matches &quot;{searchTerm}&quot;.
                </p>
            ) : !error ? (
                <p className="py-12 text-center text-zinc-500">
                    No service categories are available right now.
                </p>
            ) : null}

            {categories.length > 4 && activeCategory === null && !searchTerm && (
                <div className="mt-10 flex justify-center">
                    <button
                        type="button"
                        onClick={() => setShowAll((current) => !current)}
                        className="rounded-xl border border-[#4e73df]/20 px-10 py-3 text-sm font-bold text-[#4e73df] transition-all duration-300 hover:bg-[#4e73df] hover:text-white"
                    >
                        {showAll ? "Show less" : "View all"}
                    </button>
                </div>
            )}
        </section>
    );
};

export default Services;