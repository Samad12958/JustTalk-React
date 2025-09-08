import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useState } from 'react';

const slides = [
  { img: 'https://justtawk.com/images/Step-im-1.png', step: 1, text: 'Click on Book a Free Demo' },
  { img: 'https://justtawk.com/images/Step-two.png', step: 2, text: 'Create an account with your email and phone number' },
  { img: 'https://justtawk.com/images/Step-four.png', step: 3, text: 'Select your country and choose a customer care number for your business' },
  { img: 'https://justtawk.com/images/Step-three.png', step: 4, text: 'Enter FAQs (Frequently Asked Questions) about your business' },
  { img: 'https://justtawk.com/images/Step-five.png', step: 5, text: 'Your 24×7 call center is live now' },
  { img: 'https://justtawk.com/images/Step-six.png', step: 6, text: 'Start your JustTawk amazing journey' },
];

export default function ImageSlider() {

    const [activeIndex, setActiveIndex] = useState(0);



  return (
    <div className="w-full flex justify-center py-8">
      <div className="w-full max-w-7xl px-4">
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
              <div  className={`group h-[520px] max-w-sm mx-auto flex flex-col rounded-3xl border shadow-xl overflow-hidden transition-colors ${
      idx === activeIndex ? 'bg-[#ED8B32] text-white' : 'bg-white text-indigo-600 hover:bg-[#ED8B32] hover:text-white'
    }`} >
                {/* IMAGE 80 % h + 40 px top padding */}
                <div className="h-4/5 w-full pt-10 flex justify-center items-start overflow-hidden rounded-t-3xl">
                  <img
                    src={slide.img}
                    alt={`Step ${slide.step}`}
                    className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* LEFT-ALIGNED CONTENT */}
                <div className="px-5 ml-5 pb-4">
                  <div className=" text-sm font-semibold">
                    Step {slide.step}
                  </div>
                  <p className="text-sm mt-1">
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