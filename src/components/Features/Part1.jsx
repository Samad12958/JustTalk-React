
import { useRegion } from "../../context/RegionContext";

/* --------------------------------------------------
   INDIA  –  6  sections
-------------------------------------------------- */
const indiaSections = [
  {
    image: "https://justtawk.com/images/features-img-01s.png",
    mainHeading: "After-Office Hours Support",
    subHeading: "Never Miss a Customer Call",
    paras: [
      "Just Tawk is a proud initiative by Technotask, a company known for /n revolutionising the customer-service industry.",
      "The Problem: Businesses often miss inquiries during non-working hours, /n leading to dissatisfied customers.",
      "The Solution: With Just Tawk, your communication channels stay active /n 24/7, so customers always receive timely assistance, even after office hours.",
    ],
    useCase:
      "A healthcare provider managing patient inquiries round the /n clock ensures critical calls are never missed, saving lives and building trust.",
  },
  {
    image: "https://justtawk.com/images/features-img-02.png",
    mainHeading: "Handling Seasonal and Sudden Demand Surges",
    subHeading: "Seamless Support During High-Volume Periods",
    paras: [
      "The Problem: Hiring, training, and managing in-house staff is expensive and /n time-consuming.",
      "The Solution: Just Tawk offers a subscription-based model starting at /n ₹4,999/month, which includes trained agents ready to manage calls from day one—no recruitment or training costs required.",
    ],
    useCase:
      "Start-ups looking to save costs while delivering professional /n customer service choose Just Tawk for its efficiency and flexibility.",
  },
  {
    image: "https://justtawk.com/images/features-img-03.png",
    mainHeading: "Smart Communication Management",
    subHeading: "Affordable Plans That Save You Money",
    paras: [
      "Just Tawk is a proud initiative by Technotask, a company known for /n revolutionising the customer-service industry.",
      "The Problem: During festivals, product launches, or peak sales seasons, /n customer support often struggles to keep up with the increased demand. /n The Solution: JustTawk’s scalable platform and trained agents handle /n communication spikes effortlessly, ensuring a seamless customer experience.",
    ],
    useCase:
      "E-commerce brands during festive sales rely on JustTawk to /n handle inquiries about orders, deliveries, and returns without missing a beat.",
  },
  {
    image: "https://justtawk.com/images/features-img-04.png",
    mainHeading: "Dedicated Phone Number",
    subHeading: "Your Number, Forever",
    paras: [
      "The Problem: Switching service providers often disrupts your contact /n process, leaving customers confused.",
      "The Solution: With Just Tawk, you get a dedicated phone number that /n remains yours, even if you choose to discontinue our service.",
    ],
    useCase:
      "A retail business maintains continuity with its customers by /n keeping the same number, ensuring uninterrupted communication.",
  },
  {
    image: "https://justtawk.com/images/features-img-05.png",
    mainHeading: "Omnichannel Support",
    subHeading: "Be Available on Every Platform",
    paras: [
      "The Problem: Customers prefer using different communication channels, but managing /n them can be overwhelming.",
      "The Solution: Just Tawk integrates with multiple channels—phone, email, WhatsApp, /n SMS, IVR, chatbots, and social media—so you’re always where your customers are.",
    ],
    useCase:
      "Travel agencies handle bookings via WhatsApp, queries via calls, and /n complaints on social media—all seamlessly managed with Just Tawk.",
  },
  {
    image: "https://justtawk.com/images/features-img-06.png",
    mainHeading: "Scalable, Subscription-Based Model",
    subHeading: "Flexibility for Growing Businesses",
    paras: [
      "The Problem: As your business grows, communication needs evolve, and /n rigid solutions fail to keep up.",
      "The Solution: JustTawk’s scalable plans grow with your business, ensuring /n you pay only for what you need.",
    ],
    useCase:
      "A start-up with a limited budget starts with the basic plan and /n scales up as its customer base expands, without disruptions.",
  },
];

/* --------------------------------------------------
   UAE  –  5  sections
-------------------------------------------------- */
const uaeSections = [
  {
    image: "https://justtawk.com/ae/images/feat-img-022.png",
    mainHeading: "After-Office Hours Support",
    subHeading: "Never Miss a Customer Call",
    paras: [
      "Just Tawk is a proud initiative by Technotask, a company known for /n revolutionising the customer-service industry.",
      "The Problem: Businesses often miss inquiries during non-working hours, /n leading to dissatisfied customers.",
      "The Solution: With Just Tawk, your communication channels stay active /n 24/7, so customers always receive timely assistance, even after office hours.",
    ],
    useCase:
      "A healthcare provider managing patient inquiries round the /n clock ensures critical calls are never missed, saving lives and building trust.",
  },
  {
    image: "https://justtawk.com/ae/images/feat-img-03.png",
    mainHeading: "Handling Seasonal and Sudden Demand Surges",
    subHeading: "Seamless Support During High-Volume Periods",
    paras: [
      "The Problem: Hiring, training, and managing in-house staff is expensive and /n time-consuming.",
      "The Solution: Just Tawk offers a subscription-based model starting at /n <span>AED 499/month</span>, which includes trained agents ready to manage calls from day one—no recruitment or training costs required.",
    ],
    useCase: "Start-ups looking to save costs while delivering professional /n customer service choose Just Tawk for its efficiency and flexibility.",
  },
  {
    image: "https://justtawk.com/ae/images/feat-img-06.png",
    mainHeading: "Dedicated Phone Number",
    subHeading: "Your Number, Forever",
    paras: [
      "The Problem: Switching service providers often disrupts your contact /n process, leaving customers confused.",
      "The Solution: With Just Tawk, you get a dedicated phone number that /n remains yours, even if you choose to discontinue our service.",
    ],
    useCase: "A retail business maintains continuity with its customers by /n keeping the same number, ensuring uninterrupted communication.",
  },
  {
    image: "https://justtawk.com/ae/images/features-img-05.png",
    mainHeading: "Omnichannel Support",
    subHeading: "Be Available on Every Platform",
    paras: [
      "The Problem: Customers prefer using different communication channels, but managing /n them can be overwhelming.",
      "The Solution: Just Tawk integrates with multiple channels—phone, email, WhatsApp, /n SMS, IVR, chatbots, and social media—so you’re always where your customers are.",
    ],
    useCase: "Travel agencies handle bookings via WhatsApp, queries via calls, and /n complaints on social media—all seamlessly managed with Just Tawk.",
  },
  {
    image: "https://justtawk.com/ae/images/feat-img-077.png",
    mainHeading: "Scalable, Subscription -Based Model",
    subHeading: "Flexibility for Growing Businesses",
    paras: [
      "The Problem: As your business grows, communication needs evolve, and /n rigid solutions fail to keep up.",
      "The Solution: JustTawk’s scalable plans grow with your business, ensuring /n you pay only for what you need.",
    ],
    useCase: "A start-up with a limited budget starts with the basic plan and scales up as its customer base expands, without disruptions.",
  },
];

/* ----------  HELPERS  ---------- */
const renderLines = (text) =>
  text.split("/n").map((line, i) => (
    <span key={i}>
      {line}
      {i < text.split("/n").length - 1 && <br />}
    </span>
  ));

const renderPara = (p) => (
  <p className="mt-3 text-gray-700">
    {p.split("/n").map((line, j) => (
      <span key={j}>
        {line}
        {j < p.split("/n").length - 1 && <br />}
      </span>
    ))}
  </p>
);

/* ----------  COMPONENT  ---------- */
export default function Part1() {
  const { region } = useRegion();
  const sections = region === "india" ? indiaSections : uaeSections;

  return (
    <div className="bg-[#E7F4FB] w-full">
      {/* ----------  TOP HEADING  ---------- */}
      <div className="top-heading w-full flex flex-col justify-center items-center text-center gap-4 pt-16 pb-10 px-4">
        <h1 className="text-4xl font-semibold">
          Affordable Communication? <br />
          <span className="text-[#243D90]">JustTawk</span> It Over.
        </h1>
        <p className="text-md max-w-3xl">
          Have questions or need assistance? We’re here to help! Reach out to us for customer support,
          partnership opportunities, or any inquiries about our services. Our team is available 24/7 to ensure
          you get the best experience with Just Tawk.
        </p>
      </div>

      {/* ----------  IMAGE + TEXT ROWS  ---------- */}
      <div className="image-sections max-w-6xl mx-auto px-4 pb-16 space-y-12">
        {sections.map((sec, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={idx}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                isEven ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* IMAGE */}
              <div className="w-full md:w-1/2 flex justify-center">
                <img
                  className="w-full max-w-[450px] h-auto object-cover rounded-xl shadow-md"
                  src={sec.image}
                  alt={sec.mainHeading}
                />
              </div>

              {/* CONTENT */}
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h2 className="text-3xl font-bold leading-tight text-[#332C5C]">
                  {renderLines(sec.mainHeading)}
                  <span className="block text-sm font-medium text-gray-600 mt-1">
                    {sec.subHeading}
                  </span>
                </h2>

                {sec.paras.map((p, i) => (
                  <div key={i} className="mt-3 text-gray-700">
                    {renderPara(p)}
                  </div>
                ))}

                <p className="mt-4 text-sm font-semibold">
                  <span className="text-[#3F2F5C]">Use Case:</span> {renderLines(sec.useCase)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}