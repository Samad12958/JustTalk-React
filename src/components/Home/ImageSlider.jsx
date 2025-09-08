
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useState } from 'react';
import { useRegion } from "../../context/RegionContext";

export default function ImageSlider() {
  const { region } = useRegion();
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      img: region === "india"
        ? "https://justtawk.com/images/Step-im-1.png"
        : "https://justtawk.com/ae/images/Step-im-1.png",
      step: 1,
      text: <>Click on <strong>Book a Free Demo</strong></>
    },
    {
      img: "https://justtawk.com/images/Step-two.png",
      step: 2,
      text: <>Create an account with your <strong>email and phone number</strong></>
    },
    {
      img: "https://justtawk.com/images/Step-four.png",
      step: 3,
      text: <>Select your country and choose a <strong>Customer care number</strong> for your business</>
    },
    {
      img: "https://justtawk.com/images/Step-three.png",
      step: 4,
      text: <>Enter <strong>FAQs</strong> (Frequently Asked Questions) about your business</>
    },
    {
      img: "https://justtawk.com/images/Step-five.png",
      step: 5,
      text: <>Your <strong>24×7 call center</strong> is live now</>
    },
    {
      img: "https://justtawk.com/images/Step-six.png",
      step: 6,
      text: <>Start your <strong>amazing journey</strong></>
    }
  ];

  return (
    <div className="w-full flex justify-center py-8 px-4">
      <div className="w-full max-w-7xl">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          spaceBetween={24}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          onSlideChange={({ realIndex }) => setActiveIndex(realIndex)}
          className="mySwiper"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={slide.step}>
              <div
                className={`group h-[480px] md:h-[520px] max-w-sm mx-auto flex flex-col rounded-3xl border shadow-xl overflow-hidden transition-colors duration-300
                  ${idx === activeIndex ? 'bg-[#ED8B32] text-white' : 'bg-white text-[#332C5C] hover:bg-[#ED8B32] hover:text-white'}`}
              >
                {/* Image Section */}
                <div className="h-3/5 w-full pt-10 flex justify-center items-start overflow-hidden rounded-t-3xl">
                  <img
                    src={slide.img}
                    alt={`Step ${slide.step}`}
                    className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Content Section */}
                <div className="flex-1 px-5 pb-6 flex flex-col justify-center">
                  <div className="text-2xl font-semibold">Step {slide.step}</div>
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: '#332C5C' }}>
                    {slide.text}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}