"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    id: 1,
    title: "Discover Your Next Great Escape",
    subtitle:
      "Explore hundreds of community-shared titles across fiction, science, and history—completely free to borrow.",
    // Moody dark library shelves with deep shadows that make the white button pop
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1920&q=85",
  },
  {
    id: 2,
    title: "Share the Stories You Love",
    subtitle:
      "Have books gathering dust on your shelf? List them on BookNook and connect with fellow readers in your community.",
    // Minimalist editorial open book on a dark charcoal surface
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1920&q=85",
  },
  {
    id: 3,
    title: "Borrow Simply, Read Endless Worlds",
    subtitle:
      "Track your reading journey, manage your borrowed books, and return them with a single click.",
    // Rich dark wooden reading room with crimson & leather tones
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1920&q=85",
  },
];

export default function HeroSlider() {
  return (
    <section className="w-full">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        className="h-[460px] md:h-[540px] w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative w-full h-full bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: `url("${slide.image}")` }}
            >
              {/* Dark Overlay for text readability */}
              <div className="absolute inset-0 bg-black/55" />

              <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white space-y-5">
                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                  {slide.title}
                </h1>
                <p className="text-base sm:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
                  {slide.subtitle}
                </p>
                <div className="pt-2">
                  <Link
                    href="/books"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#7A203B] px-7 py-3 text-sm font-bold tracking-wider text-white shadow-md transition-all duration-300 hover:shadow-xl"
                  >
                    <span>Browse Books</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
