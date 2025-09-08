import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useRegion } from "../../context/RegionContext"


export default function CaseStudy() {

  const navigate = useNavigate();
  const {region} = useRegion();

  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      {/* TOP HEADING */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#332C5C]">
          Solve Your B2B Communication
          <br />
          Challenges with Justtawk
        </h2>
      </div>

      {/* CASE-STUDIES + IMAGE ROW */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center justify-around">
        {/* LEFT: CASE STUDIES CONTENT */}
        <div className="flex flex-col gap-4 justify-center">
          <h3 className="text-2xl font-semibold text-gray-800">Case Studies</h3>
          <h4 className="text-xl font-semibold text-gray-700">
            Struggling with Customer Support?
          </h4>
          <p className="text-gray-600">
            If you're a distributor finding it hard to keep up with customer
            queries, Justtawk simplifies your support process.
          </p>

          <div className="flex gap-4 mt-4">
            <Button  onClick={()=> navigate("/user-stories")}  className="bg-[#EC8D36] hover:cursor-pointer text-white rounded-full px-6 py-3 font-semibold hover:bg-[#d97a28] transition-colors">
              Read The Stories
            </Button>
            <Button
            onClick={()=> navigate("/user-stories")}
              variant="outline"
              className="rounded-full px-6 py-3 border-[#332C5C] text-[#332C5C] hover:bg-[#EC8D36] hover:text-white transition-colors"
            >
              View all Stories
            </Button>
          </div>
        </div>

        {/* RIGHT: IMAGE */}
        <div className="flex justify-center">
          <img
            src={`${region === "india" ? "https://justtawk.com/images/img-3.png":"https://justtawk.com/ae/images/ae-call-02.png" }  `}
            alt="Case study"
            className="w-full max-w-md h-auto object-contain rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}