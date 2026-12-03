"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { BACKEND_URL } from "@/keyword";

import DestinationHero from "../../../components/productpage/DestinationHero";
import ProductCard from "../../../components/productpage/ProductCard";
import ProductSkeleton from "../../../components/productpage/ProductSkeleton";

export default function DestinationPage() {
    const params = useParams();

    const state = Array.isArray(params?.slug)
        ? params.slug[0]
        : params?.slug;

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);
    const [loadedState, setLoadedState] = useState(null);
    const isLoading = loading || loadedState !== state;

    const stateName = state
        ? decodeURIComponent(state)
              .replace(/-/g, " ")
              .replace(/\b\w/g, (char) => char.toUpperCase())
        : "Destinations";
    const stateQuery =
        stateName === "Jammu And Kashmir" ? "Jammu & Kashmir" : stateName;

    useEffect(() => {
        if (!state) return;

        let active = true;

        (async () => {
            try {
                const query = new URLSearchParams({
                    type: "Tour",
                    state: stateQuery,
                });
                const res = await fetch(
                    `${BACKEND_URL}/api/products/categories?${query}`,
                    { cache: "no-store" },
                );

                if (!res.ok) {
                    throw new Error(
                        `API request failed: ${res.status} ${res.statusText}`,
                    );
                }

                const data = await res.json();
                if (active) {
                    setProducts(
                        Array.isArray(data?.products) ? data.products : [],
                    );
                    setError("");
                }
            } catch (err) {
                if (active) {
                    console.error("Failed to fetch tours:", err);
                    setError("Unable to load tours.");
                    setProducts([]);
                }
            } finally {
                if (active) {
                    setLoading(false);
                    setLoadedState(state);
                }
            }
        })();

        return () => {
            active = false;
        };
    }, [state, stateQuery, retryCount]);

    return (
        <main className="min-h-screen bg-[#F8F5EE] text-[#2E2E2A]">

            <DestinationHero stateName={stateName} />

            <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">

                {/* Top Bar */}
                <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

                    <div>
                        <p className="text-sm uppercase tracking-[0.2em] text-[#5E6B58]">
                            Tours
                        </p>

                        <h2 className="mt-2 font-['Playfair_Display'] text-3xl md:text-4xl">
                            Tours in {stateName}
                        </h2>
                    </div>

                    {!isLoading && !error && (
                        <p className="text-gray-500">
                            {products.length}{" "}
                            {products.length === 1
                                ? "tour"
                                : "tours"}{" "}
                            available
                        </p>
                    )}

                </div>

                {/* Loading */}
                {isLoading && (
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <ProductSkeleton key={item} />
                        ))}
                    </div>
                )}

                {/* Error */}
                {!isLoading && error && (
                    <div className="border border-[#E4E0D8] bg-white p-10 text-center">

                        <h2 className="font-['Playfair_Display'] text-2xl">
                            Something went wrong
                        </h2>

                        <p className="mt-3 text-gray-500">
                            {error}
                        </p>

                        <button
                            onClick={() => {
                                setLoading(true);
                                setError("");
                                setRetryCount((count) => count + 1);
                            }}
                            className="mt-6 bg-[#5E6B58] px-6 py-3 text-white"
                        >
                            Try Again
                        </button>

                    </div>
                )}

                {/* Empty */}
                {!isLoading &&
                    !error &&
                    products.length === 0 && (
                        <div className="border border-[#E4E0D8] bg-white p-12 text-center">

                            <h2 className="font-['Playfair_Display'] text-3xl">
                                No Tours Found
                            </h2>

                            <p className="mt-3 text-gray-500">
                                We couldn't find any tours in{" "}
                                {stateName}.
                            </p>

                            <Link
                                href="/tours"
                                className="mt-6 inline-block bg-[#5E6B58] px-6 py-3 text-white"
                            >
                                View All Tours
                            </Link>

                        </div>
                    )}

                {/* Products */}
                {!isLoading &&
                    !error &&
                    products.length > 0 && (
                        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

                            {products.map((product) => (
                                <ProductCard
                                    key={
                                        product?._id ||
                                        product?.slug
                                    }
                                    product={product}
                                />
                            ))}

                        </div>
                    )}

            </section>
        </main>
    );
}
