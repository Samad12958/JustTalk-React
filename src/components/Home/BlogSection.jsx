

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useRegion } from "../../context/RegionContext";

export default function BlogSection() {
  const { region } = useRegion();

  /* -------------------------------------------------
   * INDIA BLOGS (old structure)
   * ------------------------------------------------- */
  const indiaBlogs = [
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

  /* -------------------------------------------------
   * UAE BLOGS (new structure)
   * ------------------------------------------------- */
  const uaeBlogs = [
    {
      image: "https://justtawk.com/ae/images/ae-blog-01.png",
      heading: "The Emirati Boutique Owner – Dubai",
      features: [
        "Fatima, who runs a high-end Abaya boutique in Dubai, struggled with managing customer calls during prayer hours and late-night inquiries from international customers.",
        "After switching to JustTawk, her boutique now offers 24/7 customer support with AI, automatically handles WhatsApp and voice queries, and has seen a 40% rise in completed orders.",
      ],
      bottomText: "“Now I can serve my clients even when the shop is closed. JustTawk became my second shop assistant!”",
    },
    {
      image: "https://justtawk.com/ae/images/ae-blog-02.png",
      heading: "The Tech Startup – Abu Dhabi",
      features: [
        "A SaaS company in Hub71, Abu Dhabi had a lean team but frequent support queries from trial users.",
        "With JustTawk, they automated Tier-1 queries, integrated CRM with their support bot, and focused developers on product-building instead of support.",
      ],
      bottomText: "“It saved us hiring a full-time support agent. Our users are happier and we have time to build.”",
    },
    {
      image: "https://justtawk.com/ae/images/ae-blog-03.png",
      heading: "The Wellness Coach – Sharjah",
      features: [
        "Amina, a freelance health coach in Sharjah, was overwhelmed managing DMs, appointment bookings, and follow-ups.",
        "JustTawk helped her automatically reply to client inquiries 24/7, schedule appointments via chatbot, and provide a seamless, branded experience.",
      ],
      bottomText: "“Clients think I have a team now — it’s just me and JustTawk!”",
    },
    {
      image: "https://justtawk.com/ae/images/ae-blog-04.png",
      heading: "The Logistics Company – Jebel Ali",
      features: [
        "A growing logistics firm was missing customer calls during peak delivery hours and Fridays.",
        "With JustTawk, they handled all shipment inquiries with AI, gave live call access to managers on mobile, and improved delivery communication accuracy.",
      ],
      bottomText: "“We no longer miss critical calls from clients. It's like having a dispatch assistant in the cloud.”",
    },
    {
      image: "https://justtawk.com/ae/images/ae-blog-05.png",
      heading: "The Luxury Property Consultant – Dubai Marina",
      features: [
        "Omar, a solo real estate agent, was losing leads while on site visits or when clients called after hours.",
        "With JustTawk, he captured every inquiry via call and chat, sent property listings through automation, and focused on closing deals, not answering the phone.",
      ],
      bottomText: "“Now, I never lose a lead — even if I’m showing another property.”",
    },
  ];

  const blogs = region === "india" ? indiaBlogs : uaeBlogs;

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

            <CardContent className="px-6 pb-6 text-sm text-gray-700 space-y-3">
              {/* --------------- INDIA --------------- */}
              {region === "india" && (
                <>
                  <p><span className="font-medium">User:</span> {b.user}</p>
                  <p><span className="font-medium">Challenge:</span> {b.challenge}</p>
                  <p><span className="font-medium">Solution:</span> {b.solution}</p>
                  <p><span className="font-medium">Outcome:</span> {b.outcome}</p>
                </>
              )}

              {/* --------------- UAE --------------- */}
              {region === "uae" && (
                <>
                  {b.features.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                  <p className="italic text-[#332C5C] font-bold mt-3">{b.bottomText}</p>
                </>
              )}
            </CardContent>
          </Card>

        ))}
      </div>
    </section>
  );
}