
"use client";

import React, { useState, useEffect } from "react";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Delhi",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "The Kedarnath trek was absolutely amazing. Everything was well organized and the guides were very supportive.",
  },
  {
    id: 2,
    name: "Priya Verma",
    location: "Mumbai",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "One of the best travel experiences I've ever had. Beautiful destinations and seamless booking process.",
  },
  {
    id: 3,
    name: "Amit Singh",
    location: "Bangalore",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    review:
      "Highly recommended! Great service, premium stays, and unforgettable mountain views.",
  },
  {
    id: 4,
    name: "Neha Gupta",
    location: "Jaipur",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "Amazing trip planning and excellent hospitality. Everything was smooth from booking to the end of the journey.",
  },
  {
    id: 5,
    name: "Vikas Kumar",
    location: "Noida",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    review:
      "A wonderful experience! The team was professional, friendly, and made our mountain trip memorable.",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  // Auto slide every 5 seconds on mobile only
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    if (!mediaQuery.matches) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#F4F1EA] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-[#FF9800] font-medium uppercase tracking-wider">
            Testimonials
          </span>

          <h2
            className="text-4xl md:text-5xl font-bold text-[#1B5E20] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our Travelers Say
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Real stories from adventurers who explored breathtaking destinations
            with us.
          </p>
        </div>

        {/* Slider */}
        <div className="relative max-w-6xl mx-auto">

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[0, 1, 2].map((offset) => {
              const item =
                testimonials[(current + offset) % testimonials.length];

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition-all duration-300 ${
                    offset === 2 ? "hidden lg:block" : ""
                  } ${
                    offset === 1 ? "hidden md:block" : ""
                  }`}
                >
                  {/* Stars */}
                  <div className="flex gap-1 text-[#FF9800] mb-5">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>

                  {/* Review */}
                  <p className="text-gray-600 leading-relaxed mb-8 min-h-[110px]">
                    "{item.review}"
                  </p>

                  {/* User */}
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#A5D6A7]"
                    />

                    <div>
                      <h4 className="font-semibold text-[#1B5E20]">
                        {item.name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {item.location}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-8 mt-12">

            {/* Previous */}
            <button
              onClick={prevSlide}
              aria-label="Previous testimonials"
              className="w-12 h-12 rounded-full border border-[#1B5E20] text-[#1B5E20] flex items-center justify-center hover:bg-[#1B5E20] hover:text-white transition"
            >
              <FaChevronLeft />
            </button>

            {/* Pagination */}
            <div className="flex items-center gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    current === index
                      ? "w-8 bg-[#1B5E20]"
                      : "w-3 bg-[#A5D6A7]"
                  }`}
                />
              ))}
            </div>

            {/* Next */}
            <button
              onClick={nextSlide}
              aria-label="Next testimonials"
              className="w-12 h-12 rounded-full border border-[#1B5E20] text-[#1B5E20] flex items-center justify-center hover:bg-[#1B5E20] hover:text-white transition"
            >
              <FaChevronRight />
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
