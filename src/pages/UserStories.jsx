
export default function UserStories() {
  const stories = [
    {
      number: "01",
      heading: "E-commerce Startup Scales Customer Support",
      user: "Rahul, Founder of an online fashion store",
      challenge:
        "Struggled with handling a high volume of customer inquiries, leading to delayed responses and lost sales.",
      solution: "Implemented JustTawk’s AI-powered call center.",
      outcome:
        "Automated 80% of inquiries, reduced response time from hours to seconds, and improved customer satisfaction, leading to a 20% increase in sales.",
    },
    {
      number: "02",
      heading: "Real Estate Agency Enhances Lead Conversion",
      user: "Priya, Sales Manager at a real estate firm",
      challenge:
        "Missed client calls outside office hours, leading to lost potential buyers.",
      solution: "Used JustTawk’s 24/7 AI-powered communication feature.",
      outcome:
        "Captured and nurtured leads even after working hours, increasing conversion rates by 30%.",
    },
    {
      number: "03",
      heading: "Healthcare Provider Offers Round-the-Clock Assistance",
      user: "Dr. Ahmed, Owner of a telemedicine service",
      challenge:
        "Patients needed urgent consultations, but support staff was unavailable at night.",
      solution:
        "Integrated JustTawk’s unlimited contact handling and AI chatbot for scheduling and FAQs.",
      outcome:
        "24/7 patient assistance improved service reliability, reducing missed appointments by 40%.",
    },
    {
      number: "04",
      heading: "Travel Agency Monitors Agents in Real Time",
      user: "Anjali, Operations Head at a travel agency",
      challenge:
        "Difficult to track remote customer support agents’ performance.",
      solution: "Leveraged JustTawk’s Easy Monitor on the Go feature.",
      outcome:
        "Gained real-time insights, improved response efficiency by 50%, and enhanced customer experience.",
    },
    {
      number: "05",
      heading: "BPO Reduces Costs & Improves Efficiency",
      user: "Vikram, CEO of a mid-sized BPO",
      challenge:
        "High operational costs due to excessive hiring of agents to manage fluctuating call volumes.",
      solution:
        "Adopted JustTawk’s AI-powered call center for automation.",
      outcome:
        "Reduced support costs by 35%, optimized agent workload, and maintained high-quality service with AI-driven insights.",
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-[#F9FAFA] to-[#F6F6E4] px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-5xl mx-auto">
        {/* ---------- 2 columns on lg, 1 on md/sm ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
          {stories.map((s) => (
            <article
              key={s.number}
              className="relative bg-gradient-to-b from-[#E0E5FA] to-[#F2D5B9] rounded-2xl p-6 shadow-sm hover:shadow-lg transition "
            >
              {/* number badge - top-left corner */}
              <span className="absolute top-0 left-0 mb-3 w-10 h-10 flex items-center justify-center bg-[#1962F2] text-white font-bold rounded-full">
                {s.number}
              </span>

              <div className="pt-2 flex flex-col gap-3 mt-3">
                <div>
                  <span className="text-md font-bold text-[#332C5C]">User: </span>
                  <span className="text-md text-gray-800">{s.user}</span>
                </div>

                <div>
                  <span className="text-md font-bold text-[#332C5C]">Challenge: </span>
                  <span className="text-md text-gray-800">{s.challenge}</span>
                </div>

                <div>
                  <span className="text-md font-bold text-[#332C5C]">Solution: </span>
                  <span className="text-md text-gray-800">{s.solution}</span>
                </div>

                <div>
                  <span className="text-md font-bold text-[#332C5C]">Outcome: </span>
                  <span className="text-md text-gray-800">{s.outcome}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}