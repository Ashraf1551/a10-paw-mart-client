import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import i1 from "../assets/1.avif";
import i2 from "../assets/2.avif";
import i3 from "../assets/3.avif";

const slides = [
  {
    image: i1,
    tagline: "Find Your Furry Friend Today!",
    subtitle: "Browse thousands of pets waiting for their forever home",
  },
  {
    image: i2,
    tagline: "Adopt, Don't Shop — Give a Pet a Home",
    subtitle: "Every adoption saves a life and opens space for another rescue",
  },
  {
    image: i3,
    tagline: "Because Every Pet Deserves Love and Care",
    subtitle: "Premium supplies and accessories for your beloved companions",
  },
];

const Slider = () => {
  return (
    <div className="relative [&_.swiper-button-next]:hidden [&_.swiper-button-prev]:hidden sm:[&_.swiper-button-next]:flex sm:[&_.swiper-button-prev]:flex">
      <Swiper
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Navigation, Pagination]}
        className="mySwiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative">
              <img
                src={slide.image}
                className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover"
                alt={`Pet care slide ${index + 1}`}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-xl">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                      {slide.tagline}
                    </h1>
                    <p className="text-white/80 text-sm sm:text-base md:text-lg mb-6">
                      {slide.subtitle}
                    </p>
                    <div className="flex gap-3">
                      <a
                        href="/services"
                        className="btn btn-primary btn-sm sm:btn-md"
                      >
                        Browse Pets
                      </a>
                      <a
                        href="/category/Pets"
                        className="btn btn-outline btn-sm sm:btn-md text-white border-white hover:bg-white hover:text-black"
                      >
                        Adopt Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
