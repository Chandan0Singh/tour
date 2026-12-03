"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { toDisplayImageUrl } from "@/lib/imageUrl";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=700";

function getProductImage(product) {
  const image = product?.bannerImage?.trim()
    ? product.bannerImage
    : product?.images?.find(
        (item) => typeof item?.url === "string" && item.url.trim(),
      )?.url;

  return toDisplayImageUrl(image) || FALLBACK_IMAGE;
}

function hasProductImage(product) {
  return Boolean(
    product?.bannerImage?.trim() ||
      product?.images?.some(
        (item) => typeof item?.url === "string" && item.url.trim(),
      ),
  );
}

export default function FeaturedTreks({
  data,
  tours = [],
  tourPackagesImage,
}) {
  const carouselRef = useRef(null);
  const trek = data?.find((item) => item.type?.toLowerCase() === "trek") || data?.[0];
  const tourProducts = tours.filter((item) => item.type?.toLowerCase() === "tour");
  const tour =
    tourProducts.find(hasProductImage) || tourProducts[0] || tours[0];
  const experiences = [
    { title: "Treks", text: "Explore the best Himalayan treks", image: getProductImage(trek), href: "/treks" },
    { title: "Tour Packages", text: "Scenic tours & family vacations", image: toDisplayImageUrl(tourPackagesImage) || FALLBACK_IMAGE, href: "/tours" },
    { title: "Camping", text: "Stay close to nature under the stars", image: getProductImage(data?.[2]) },
    { title: "Bike Trips", text: "Epic road trips for thrill seekers", image: getProductImage(data?.[3]) },
    { title: "Weekend Getaways", text: "Short trips, big memories", image: getProductImage(trek) },
    { title: "Custom Trips", text: "Customized itineraries", image: getProductImage(tour) },
  ];

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const card = carousel.querySelector(".experience-card");
    const gap = Number.parseFloat(window.getComputedStyle(carousel).gap) || 0;
    carousel.scrollBy({
      left: direction * ((card?.getBoundingClientRect().width || carousel.clientWidth) + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="tour-section tour-section--tight">
      <div className="tour-container experience-section-heading">
        <div className="tour-section-heading"><p className="tour-kicker">EXPLORE EXPERIENCES <ArrowRight size={14} /></p></div>
      </div>
      <div className="experience-carousel" role="region" aria-label="Explore experiences">
        <button
          type="button"
          className="experience-carousel__control experience-carousel__control--previous"
          aria-label="Show previous experiences"
          onClick={() => scrollCarousel(-1)}
        >
          <ArrowRight size={22} />
        </button>
        <div className="experience-grid" ref={carouselRef} tabIndex={0} aria-label="Experience cards">
          {experiences.map((item) => (
            <article className="experience-card" key={item.title}>
              {item.href ? (
                <Link href={item.href} aria-label={`Explore ${item.title}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(event) => {
                      if (event.currentTarget.dataset.fallbackApplied) return;
                      event.currentTarget.dataset.fallbackApplied = "true";
                      event.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                  <div><h3>{item.title}</h3><p>{item.text}</p><span className="round-arrow"><ArrowRight size={13} /></span></div>
                </Link>
              ) : (
                <>
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(event) => {
                      if (event.currentTarget.dataset.fallbackApplied) return;
                      event.currentTarget.dataset.fallbackApplied = "true";
                      event.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                  <div><h3>{item.title}</h3><p>{item.text}</p><span className="round-arrow"><ArrowRight size={13} /></span></div>
                </>
              )}
            </article>
          ))}
        </div>
        <button
          type="button"
          className="experience-carousel__control experience-carousel__control--next"
          aria-label="Show next experiences"
          onClick={() => scrollCarousel(1)}
        >
          <ArrowRight size={22} />
        </button>
      </div>
    </section>
  );
}