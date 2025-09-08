
import Card from "../Card";

export default function Section2() {
  const cards = [
    { image: "https://justtawk.com/images/solution-01.png", heading: "After-Office Hours & 24/7 Support", para: "Never miss a customer query, even outside business hours." },
    { image: "https://justtawk.com/images/solution-02.png", heading: "Festival & High-Demand Seasons", para: "Handle sudden surges without hiring extra staff." },
    { image: "https://justtawk.com/images/solution-03.png", heading: "Cost-Effective Alternative to Hiring", para: "Save on overhead costs with trained professionals." },
  ];

  return (
    <section className="bg-[#FEFFFF] px-4 sm:px-6 md:px-8 lg:px-12 py-16 md:py-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* HEADING */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
          Inbound Communication: <br />
          The Heart of Customer Support
        </h2>
        <p className="text-base sm:text-lg text-gray-700 mt-4 max-w-4xl mx-auto">
          Managing incoming customer queries effectively is the key to delivering exceptional support. Just Tawk ensures that every
          inbound call, message, or query is handled promptly, reducing wait times and improving customer satisfaction.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-[#3F2F5C] mt-6">
          How Just Tawk Solves Your Inbound Communication Challenges:
        </h3>

        {/* CARDS - forced centre on all screens */}
        <div className="w-full mt-10 md:mt-12 flex flex-wrap justify-center gap-6 md:gap-8">
          {cards.map((card, index) => (
            <Card key={index} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}