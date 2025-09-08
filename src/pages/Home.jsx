import ImageSlider from "../components/Home/ImageSlider";
import TopSection from "../components/Home/TopSection";
import KeyFeatures from "../components/Home/KeyFeatures";
import OmnichannelCards from "../components/Home/Omnichannelcards";
import CaseStudy from "../components/Home/CaseStudy";
import WhoCanBenefit from "../components/Home/WhoCanBenefit";
import FaqSection from "../components/Home/FaqSection";
import BlogSection from "../components/Home/BlogSection"
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="w-full flex flex-col items-center gap-16 py-16">
            <TopSection />

            {/* 6-steps intro */}
            <div className="w-full flex flex-col items-center gap-2 px-4">
                <h1 className="text-[#332C5C] text-center text-3xl md:text-4xl font-medium max-w-2xl">
                    6 Steps to Exceptional <br /> Customer Experiences:
                </h1>
                <p className="text-center text-gray-600 max-w-2xl mt-4">
                    Exceptional customer experiences are within reach. Here are 6 steps to make it happen.
                </p>
            </div>

            <ImageSlider />
            <KeyFeatures />
            <OmnichannelCards />

            {/* CTA banner */}
            <div className="w-[90%] max-w-5xl bg-[#4A56AB] rounded-3xl flex flex-col items-center gap-4 py-12 px-6 text-white text-center">
                <h2 className="text-2xl md:text-3xl font-bold">Easy Monitoring, Anytime, Anywhere</h2>
                <p className="text-lg opacity-90">Your Call Center, On the Go</p>
                <p className="text-sm opacity-80">Multi-Device Access | Built-In CRM | Call Recording</p>

                <button
                    className="bg-[#EC8D36] text-white rounded-3xl px-6 py-3 font-semibold
                      mt-2"
                >
                    Subscribe Now
                </button>
            </div>


            <CaseStudy />
            <WhoCanBenefit />
            <FaqSection/>
            <BlogSection/>
            <button className="bg-[#EC8D36] text-white hover:underline rounded-2xl px-4 py-1">
                <Link to="/user-stories">View Stories</Link>
            </button>
        </div>
    );
}