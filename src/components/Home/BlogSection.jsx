
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function BlogSection() {
  const blogs = [
    {
      image: "https://justtawk.com/images/blog-02.png",
      heading: "Real Estate Agency Enhances Lead Conversion",
      user: "Priya, Sales Manager at a real estate firm",
      challenge: "Missed client calls outside office hours, leading to lost potential buyers.",
      solution: "Used JustTawk’s 24/7 AI-powered communication feature.",
      outcome: "Captured and nurtured leads even after working hours, increasing conversion rates by 30%.",
    },
    {
      image: "https://justtawk.com/images/blog-03.png",
      heading: "Healthcare Provider Offers Round-the-Clock Assistance",
      user: "Dr. Ahmed, Owner of a telemedicine service",
      challenge: "Patients needed urgent consultations, but support staff was unavailable at night.",
      solution: "Integrated JustTawk’s unlimited contact handling and AI chatbot for scheduling and FAQs.",
      outcome: "24/7 patient assistance improved service reliability, reducing missed appointments by 40%.",
    },
    {
      image: "https://justtawk.com/images/blog-04.png",
      heading: "Travel Agency Monitors Agents in Real Time",
      user: "Anjali, Operations Head at a travel agency",
      challenge: "Difficult to track remote customer support agents’ performance.",
      solution: "Implemented JustTawk’s AI-powered call center.",
      outcome: "Gained real-time insights, improved response efficiency by 50%, and enhanced customer experience.",
    },
    {
      image: "https://justtawk.com/images/blog-05.png",
      heading: "E-commerce Startup Scales Customer Support",
      user: "Rahul, Founder of an online fashion store",
      challenge: "Struggled with handling a high volume of customer inquiries, leading to delayed responses and lost sales.",
      solution: "Implemented JustTawk’s AI-powered call center.",
      outcome: "Automated 80% of inquiries, reduced response time from hours to seconds, and improved customer satisfaction, leading to a 20% increase in sales.",
    },
    {
      image: "https://justtawk.com/images/blog-02.png",
      heading: "Real Estate Agency Enhances Lead Conversion",
      user: "Priya, Sales Manager at a real estate firm",
      challenge: "Missed client calls outside office hours, leading to lost potential buyers.",
      solution: "Used JustTawk’s 24/7 AI-powered communication feature.",
      outcome: "Captured and nurtured leads even after working hours, increasing conversion rates by 30%.",
    },
    {
      image: "https://justtawk.com/images/blog-06.png",
      heading: "BPO Reduces Costs & Improves Efficiency",
      user: "Vikram, CEO of a mid-sized BPO",
      challenge: "High operational costs due to excessive hiring of agents to manage fluctuating call volumes.",
      solution: "Adopted JustTawk’s AI-powered call center for automation.",
      outcome: "Reduced support costs by 35%, optimized agent workload, and maintained high-quality service with AI-driven insights.",
    },
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-[#F6F4EF]">
      <h1 className="text-4xl text-center font-medium text-[#332C5C] mb-12">
        Our Top Viewed Blogs
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {blogs.map((b, idx) => (
          <Card
            key={idx}
            className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
          >
            {/* IMAGE WRAPPER */}
            <div className="px-6 pt-6">
              <div className="rounded-xl overflow-hidden h-56">
                <img
                  src={b.image}
                  alt={b.heading}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold text-[#332C5C] leading-tight">
                {b.heading}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4 text-sm text-gray-700 px-6 pb-6">
              <p><span className="font-medium">User:</span> {b.user}</p>
              <p><span className="font-medium">Challenge:</span> {b.challenge}</p>
              <p><span className="font-medium">Solution:</span> {b.solution}</p>
              <p><span className="font-medium">Outcome:</span> {b.outcome}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}