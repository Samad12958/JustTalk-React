// import { useRegion } from "../context/RegionContext"


// export default function UserStories() {

//   const {region} = useRegion();


//   const stories = region === "india"? indiaStories = [
//     {
//       number: "01",
//       heading: "E-commerce Startup Scales Customer Support",
//       user: "Rahul, Founder of an online fashion store",
//       challenge:
//         "Struggled with handling a high volume of customer inquiries, leading to delayed responses and lost sales.",
//       solution: "Implemented JustTawk’s AI-powered call center.",
//       outcome:
//         "Automated 80% of inquiries, reduced response time from hours to seconds, and improved customer satisfaction, leading to a 20% increase in sales.",
//     },
//     {
//       number: "02",
//       heading: "Real Estate Agency Enhances Lead Conversion",
//       user: "Priya, Sales Manager at a real estate firm",
//       challenge:
//         "Missed client calls outside office hours, leading to lost potential buyers.",
//       solution: "Used JustTawk’s 24/7 AI-powered communication feature.",
//       outcome:
//         "Captured and nurtured leads even after working hours, increasing conversion rates by 30%.",
//     },
//     {
//       number: "03",
//       heading: "Healthcare Provider Offers Round-the-Clock Assistance",
//       user: "Dr. Ahmed, Owner of a telemedicine service",
//       challenge:
//         "Patients needed urgent consultations, but support staff was unavailable at night.",
//       solution:
//         "Integrated JustTawk’s unlimited contact handling and AI chatbot for scheduling and FAQs.",
//       outcome:
//         "24/7 patient assistance improved service reliability, reducing missed appointments by 40%.",
//     },
//     {
//       number: "04",
//       heading: "Travel Agency Monitors Agents in Real Time",
//       user: "Anjali, Operations Head at a travel agency",
//       challenge:
//         "Difficult to track remote customer support agents’ performance.",
//       solution: "Leveraged JustTawk’s Easy Monitor on the Go feature.",
//       outcome:
//         "Gained real-time insights, improved response efficiency by 50%, and enhanced customer experience.",
//     },
//     {
//       number: "05",
//       heading: "BPO Reduces Costs & Improves Efficiency",
//       user: "Vikram, CEO of a mid-sized BPO",
//       challenge:
//         "High operational costs due to excessive hiring of agents to manage fluctuating call volumes.",
//       solution:
//         "Adopted JustTawk’s AI-powered call center for automation.",
//       outcome:
//         "Reduced support costs by 35%, optimized agent workload, and maintained high-quality service with AI-driven insights.",
//     },
//   ] :uaeStories = [
//        {number :"01", heading: "The Emirati Boutique Owner – Dubai",para :[" <span>Fatima</span>, who runs a high-end <span> Abaya boutique</span> in Dubai, struggled with managing customer calls during prayer hours and late-night inquiries from international customers.","After switching to <span>JustTawk,</span>, her boutique now:"],
//         features : [
//           "- Offers 24/7 customer support with AI",
//           "- Automatically handles WhatsApp and voice queries",
//           "- Has seen a 40% rise in completed orders"
//         ],
//         bottomText : "“Now I can serve my clients even when the shop is closed. JustTawk became my second shop assistant!”"
//        },

//         {number :"02", heading: "The Tech Startup – Abu Dhabi",para :["A SaaS company in <span>Hub71, Abu Dhabi </span had a lean team but frequent support queries from trial users. With <span>JustTawk,</span>, they:"],
//         features : [
//           "- Automated Tier-1 queries",
//           "- Integrated CRM with their support bot",
//           "- Focused developers on product-building instead of support"
//         ],
//         bottomText : "“It saved us hiring a full-time support agent. Our users are happier and we have time to build.”"
//        },

//        {number :"03", heading: "The Wellness Coach – Sharjah",para :["<span>Amina</span>, a freelance health coach in Sharjah, was overwhelmed managing DMs, appointment bookings, and follow-ups.JustTawk helped her:"],
//         features : [
//           "- Automatically reply to client inquiries 24/7",
//           "- Schedule appointments via chatbot",
//           "- Provide a seamless, branded experience"
//         ],
//         bottomText : "“Clients think I have a team now — it’s just me and JustTawk!”"
//        },

//         {number :"04", heading: "The Logistics Company – Jebel Ali",para :["A growing logistics firm was missing customer calls during peak delivery hours and Fridays. With JustTawk, they:"],
//         features : [
//           "- Handled all shipment inquiries with AI",
//           "- Gave live call access to managers on mobile",
//           "- Improved delivery communication accuracy"
//         ],
//         bottomText : "“We no longer miss critical calls from clients. It's like having a dispatch assistant in the cloud.”"
//        },
//         {number :"05", heading: "The Luxury Property Consultant – Dubai Marina",para :["<span>Omar</span>, a solo real estate agent, was losing leads while on site visits or when clients called after hours. With JustTawk, he:"],
//         features : [
//           "- Captured every inquiry via call and chat",
//           "- Sent property listings through automation",
//           "- Focused on closing deals, not answering the phone"
//         ],
//         bottomText : "“Now, I never lose a lead — even if I’m showing another property.”"
//        }




//   ]

//   return (
//     <section className="w-full bg-gradient-to-b from-[#F9FAFA] to-[#F6F6E4] px-4 sm:px-6 lg:px-8 py-16">
//       <div className="max-w-5xl mx-auto">
//         {/* ---------- 2 columns on lg, 1 on md/sm ---------- */}
//         <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
//           {stories.map((s) => (
//             <article
//               key={s.number}
//               className="relative bg-gradient-to-b from-[#E0E5FA] to-[#F2D5B9] rounded-2xl p-6 shadow-sm hover:shadow-lg transition "
//             >
//               {/* number badge - top-left corner */}
//               <span className="absolute top-0 left-0 mb-3 w-10 h-10 flex items-center justify-center bg-[#1962F2] text-white font-bold rounded-full">
//                 {s.number}
//               </span>

//               <div className="pt-2 flex flex-col gap-3 mt-3">
//                 <div>
//                   <span className="text-md font-bold text-[#332C5C]">User: </span>
//                   <span className="text-md text-gray-800">{s.user}</span>
//                 </div>

//                 <div>
//                   <span className="text-md font-bold text-[#332C5C]">Challenge: </span>
//                   <span className="text-md text-gray-800">{s.challenge}</span>
//                 </div>

//                 <div>
//                   <span className="text-md font-bold text-[#332C5C]">Solution: </span>
//                   <span className="text-md text-gray-800">{s.solution}</span>
//                 </div>

//                 <div>
//                   <span className="text-md font-bold text-[#332C5C]">Outcome: </span>
//                   <span className="text-md text-gray-800">{s.outcome}</span>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



import { useRegion } from "../context/RegionContext";

/* ----------  INDIA DATA  ---------- */
const indiaStories = [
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

/* ----------  UAE DATA  ---------- */
const uaeStories = [
  {
    number: "01",
    heading: "The Emirati Boutique Owner – Dubai",
    para: "Fatima, who runs a high-end <span>Abaya boutique</span> in Dubai, struggled with managing customer calls during prayer hours and late-night inquiries from international customers. After switching to <span>JustTawk</span>, her boutique now:",
    features: [
      "Offers 24/7 customer support with AI",
      "Automatically handles WhatsApp and voice queries",
      "Has seen a 40% rise in completed orders",
    ],
    bottomText:
      "“Now I can serve my clients even when the shop is closed. JustTawk became my second shop assistant!”",
  },
  {
    number: "02",
    heading: "The Tech Startup – Abu Dhabi",
    para: "A SaaS company in <span>Hub71, Abu Dhabi</span> had a lean team but frequent support queries from trial users. With <span>JustTawk</span>, they:",
    features: [
      "Automated Tier-1 queries",
      "Integrated CRM with their support bot",
      "Focused developers on product-building instead of support",
    ],
    bottomText:
      "“It saved us hiring a full-time support agent. Our users are happier and we have time to build.”",
  },
  {
    number: "03",
    heading: "The Wellness Coach – Sharjah",
    para: "<span>Amina</span>, a freelance health coach in Sharjah, was overwhelmed managing DMs, appointment bookings, and follow-ups. JustTawk helped her:",
    features: [
      "Automatically reply to client inquiries 24/7",
      "Schedule appointments via chatbot",
      "Provide a seamless, branded experience",
    ],
    bottomText:
      "“Clients think I have a team now — it’s just me and JustTawk!”",
  },
  {
    number: "04",
    heading: "The Logistics Company – Jebel Ali",
    para: "A growing logistics firm was missing customer calls during peak delivery hours and Fridays. With JustTawk, they:",
    features: [
      "Handled all shipment inquiries with AI",
      "Gave live call access to managers on mobile",
      "Improved delivery communication accuracy",
    ],
    bottomText:
      "“We no longer miss critical calls from clients. It's like having a dispatch assistant in the cloud.”",
  },
  {
    number: "05",
    heading: "The Luxury Property Consultant – Dubai Marina",
    para: "<span>Omar</span>, a solo real estate agent, was losing leads while on site visits or when clients called after hours. With JustTawk, he:",
    features: [
      "Captured every inquiry via call and chat",
      "Sent property listings through automation",
      "Focused on closing deals, not answering the phone",
    ],
    bottomText:
      "“Now, I never lose a lead — even if I’m showing another property.”",
  },
];

/* ----------  COMPONENT  ---------- */
export default function UserStories() {
  const { region } = useRegion();
  const stories = region === "india" ? indiaStories : uaeStories;

  /* bold <span> helper */
  const renderSpan = (html) => (
    <span
      dangerouslySetInnerHTML={{
        __html: html.replace(
          /<span>(.*?)<\/span>/g,
          '<strong class="text-[#332C5C]">$1</strong>'
        ),
      }}
    />
  );

  return (
    <section className="w-full bg-gradient-to-b from-[#F9FAFA] to-[#F6F6E4] px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
          {stories.map((s) => (
            <article
              key={s.number}
              className="relative bg-gradient-to-b from-[#E0E5FA] to-[#F2D5B9] rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
            >
              {/* number badge */}
              <span className="absolute -top-3 left-4 w-10 h-10 flex items-center justify-center bg-[#1962F2] text-white font-bold rounded-full">
                {s.number}
              </span>

              <div className="pt-4 flex flex-col gap-3">
                {/* ------- INDIA ------- */}
                {region === "india" && (
                  <>
                    <p><span className="font-bold text-[#332C5C]">User:</span> {s.user}</p>
                    <p><span className="font-bold text-[#332C5C]">Challenge:</span> {s.challenge}</p>
                    <p><span className="font-bold text-[#332C5C]">Solution:</span> {s.solution}</p>
                    <p><span className="font-bold text-[#332C5C]">Outcome:</span> {s.outcome}</p>
                  </>
                )}

                {/* ------- UAE ------- */}
                {region === "uae" && (
                  <>
                    {/* NEW: heading shown for UAE */}
                    <h3 className="text-lg font-semibold text-[#332C5C] mb-2">
                      {s.heading}
                    </h3>

                    <p>{renderSpan(s.para)}</p>
                    <ul className="list-disc ml-5 space-y-1">
                      {s.features.map((f, i) => (
                        <li key={i} className="text-gray-800">
                          {f}
                        </li>
                      ))}
                    </ul>
                    <p className="italic text-[#332C5C] font-bold text-md mt-2">{s.bottomText}</p>
                  </> 
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}