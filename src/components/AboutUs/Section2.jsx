import { useState } from "react";

export default function Section2() {
  const jobs = [
    { title: "Business Development Executives (Marketing Executive)", location: "Banglore" },
    { title: "Branch Head", location: "Delhi" },
    { title: "Business Development Manager", location: "Banglore" },
    { title: "Marketing Executive", location: "Pune, Mumbai, Delhi" },
    { title: "Manager - International Marketing", location: "Mumbai" },
    { title: "Operations Manager", location: "Mumbai" },
  ];

  const cities = ["All", "Pune", "Mumbai", "Delhi", "Banglore"];
  const [active, setActive] = useState("All");

  const visibleJobs =
    active === "All"
      ? jobs
      : jobs.filter((j) =>
          j.location.split(", ").some((l) => l.toLowerCase() === active.toLowerCase())
        );

  return (
    <div className="relative w-full bg-white">
      {/* -------------------------------------------------------- */}
      {/*  Hero + Work Culture                                     */}
      {/* -------------------------------------------------------- */}
      <section className="px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
            Join us in redefining customer service while making
            <span className="block mt-2">an impact on businesses and lives alike.</span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Just Tawk is more than a service—it’s a movement toward better, smarter, and more
            efficient customer communication.
          </p>

          <button className="mt-6 bg-[#EC8D36] text-white rounded-full px-6 py-3 text-sm font-semibold hover:underline">
            Subscribe Now
          </button>
        </div>

        <div className="max-w-4xl mx-auto mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-6">
            Work Culture
          </h2>
          <p className="text-gray-700 leading-relaxed text-center">
            At Technotask, we&apos;ve built a culture where everyone feels at home. Our founders,
            having journeyed through the ranks of various corporates, know the value of a workplace
            that&apos;s not just productive but also genuinely joyful. <br /> <br /> We celebrate every festival
            with flair, turning our office into a place of shared happiness and energy. Regular
            get-togethers keep our team connected and motivated, breaking down barriers and ensuring
            that every voice is heard — whether it&apos;s through a casual chat or directly with our
            leadership. <br /> <br /> Here, we&apos;re all about fostering a deep sense of ownership and making
            customer-centric thinking second nature. Our employees aren&apos;t just part of the
            company — they are the heart of it, and their well-being is our top priority. Welcome to
            Technotask, where taking care of our own is at the core of who we are.
          </p>
        </div>
      </section>

    
      {/*  Current Job Opportunities – ul/li filter                */}
    
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Current Job Opportunities
          </h2>

          {/* Filter bar: ul/li */}
          <div className="w-full border-b border-gray-200 mt-4">
            <ul className="flex items-center gap-4 sm:gap-6 lg:gap-8 overflow-x-auto pb-px">
              {cities.map((city) => (
                <li
                  key={city}
                  onClick={() => setActive(city)}
                  className={`
                    relative shrink-0 px-1 py-3 sm:py-4 text-sm sm:text-base font-semibold
                    transition-colors duration-200 cursor-pointer select-none
                    ${active === city ? "text-[#332C5C]" : "text-gray-600 hover:text-gray-900"}
                  `}
                >
                  {city}
                  {active === city && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#332C5C]" />
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Job cards */}
          <div className="grid gap-5 mt-8 sm:grid-cols-2 lg:grid-cols-3">
            {visibleJobs.map((job, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
              >
                <h3 className="font-semibold text-[#332C5C]">{job.title}</h3>
                <p className="text-sm text-gray-500 mt-2">{job.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}