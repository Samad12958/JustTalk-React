import { Button } from "../ui/button";

const faqs = [
  {
    q: "How can Justtawk help grow my business?",
    a: "Justtawk lets you chat with website visitors in real time, which helps increase leads, boost conversions, and improve customer satisfaction.",
  },
  {
    q: "Will Justtawk improve my customer response time?",
    a: "Yes, it allows instant replies and automated responses, reducing wait times and keeping customers engaged.",
  },
  {
    q: "Can Justtawk help reduce bounce rates?",
    a: "Definitely. Live chat encourages visitors to stay longer and interact, lowering bounce rates and increasing engagement.",
  },
  {
    q: "Is Justtawk useful for small businesses?",
    a: "Absolutely. It's easy to set up, cost-effective, and helps small teams provide pro-level support.",
  },
  {
    q: "Can I track customer interactions with Justtawk?",
    a: "Yes, the platform offers chat history and visitor insights so you can analyze behavior and improve service.",
  },
  {
    q: "Does Justtawk support team collaboration?",
    a: "Yes, multiple agents can work together, assign chats, and provide seamless support across your team.",
  },
];




export default function FaqSection() {
  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      {/* HEADING */}
      <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl font-medium text-[#332C5C]">
          Frequently Asked Questions{" "}
          <span className="text-[#F09B36]">FAQs</span>
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          Find Clear and Detailed Answers to All Your Questions Here
        </p>
      </div>

      {/* Q&A GRID */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {faqs.map(({ q, a }, idx) => (
          <div
            key={idx}
            className="border rounded-xl p-6 bg-gray-50 flex flex-col gap-3 space-y-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-[#332C5C] font-bold text-sm">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="text-base md:text-lg font-semibold text-[#332C5C]">
                {q}
              </h3>
            </div>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              {a}
            </p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 space-y-4 sm:space-y-0">
        <p className="text-lg font-medium text-[#F09B36]">Have any questions?</p>
        <Button className="bg-[#EC8D36] text-white rounded-full px-6 py-3">
          Get In Touch
        </Button>
      </div>
    </section>
  );
}