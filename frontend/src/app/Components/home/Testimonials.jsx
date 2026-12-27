
"use client";

import React, { useState } from "react";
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
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const item = testimonials[current];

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
        <div className="max-w-3xl mx-auto">

          {/* Review Card */}
          <div
            key={item.id}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-lg text-center transition-all duration-500"
          >
            {/* Stars */}
            <div className="flex justify-center gap-1 text-[#FF9800] mb-6">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} size={20} />
              ))}
            </div>

            {/* Review */}
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-10">
              "{item.review}"
            </p>

            {/* User */}
            <div className="flex items-center justify-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#A5D6A7]"
              />

              <div className="text-left">
                <h4 className="font-semibold text-lg text-[#1B5E20]">
                  {item.name}
                </h4>
                <p className="text-sm text-gray-500">
                  {item.location}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-8 mt-10">

            <button
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border border-[#1B5E20] text-[#1B5E20] flex items-center justify-center hover:bg-[#1B5E20] hover:text-white transition"
            >
              <FaChevronLeft />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    current === index
                      ? "w-8 bg-[#1B5E20]"
                      : "w-3 bg-[#A5D6A7]"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border border-[#1B5E20] text-[#1B5E20] flex items-center justify-center hover:bg-[#1B5E20] hover:text-white transition"
            >
              <FaChevronRight />
            </button>

          </div>

          <p className="text-center text-sm text-gray-500 mt-5">
            {current + 1} / {testimonials.length}
          </p>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
