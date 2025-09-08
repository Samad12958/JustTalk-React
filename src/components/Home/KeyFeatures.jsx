

const items = [
  {
    title: "Affordable at just ₹4,999 / month",
    content:
      "AI-powered call center solution\n" +
      "Advanced analytics & reporting\n" +
      "Custom branding & API access\n" +
      "Priority support for seamless operations",
  },
  {
    title: "Unlimited Call Handling – Scale without limits!",
    content:
      "Handle unlimited customer interactions\n" +
      "AI-powered efficiency & automation\n" +
      "Seamless communication across channels\n" +
      "Reliable & cost-effective solution",
  },
  {
    title: "Easy monitoring on the Go – Stay in Control Anywhere!",
    content:
      "Real-time call tracking & analytics\n" +
      "Monitor performance from any device\n" +
      "AI-driven insights for better decision-making\n" +
      "Seamless remote supervision",
  },
  {
    title: "24*7 Communication – Always Connected, Anytime!",
    content:
      "AI-powered support round the clock\n" +
      "Never miss a customer query\n" +
      "Seamless automation for instant responses\n" +
      "Boost customer satisfaction effortlessly",
  },
];


import CustomAccordion from "../Commans/CustomAccordian";

export default function KeyFeatures() {
  return (
    <section className="py-20 px-4 md:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Our Key Features
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-stretch">
        {/* Accordion */}
        <div className="flex flex-col justify-center space-y-4">
          <CustomAccordion items={items} />
        </div>

        {/* Image */}
        <div className="flex items-center justify-center">
          <img
            src="https://justtawk.com/images/img-2.png"
            alt="Dashboard preview"
            className="w-full max-w-md h-auto object-contain rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}

