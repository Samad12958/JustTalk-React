
import Card from "../Card";

const cards = [
  { image: "https://justtawk.com/images/solution-01.png", heading: "24/7 Availability", para: "Keep Communication open round the clock." },
  { image: "https://justtawk.com/images/solution-02.png", heading: "Trained Agents", para: "Skip training costs; agents are ready to handle calls immediately." },
  { image: "https://justtawk.com/images/solution-03.png", heading: "Multilingual Support", para: "Support in 7 Indian languages, included in every plan." },
  { image: "https://justtawk.com/images/solution-04.png", heading: "Instant Setup", para: "Go live in just 5 minutes—no delays, no downtime." },
  { image: "https://justtawk.com/images/solution-05.png", heading: "Transparent Pricing", para: "Budget-friendly plans with no hidden charges." },
];

export default function Section1() {
  return (
    <section className="bg-[#E4F6FD] h-fit text-black px-4 md:px-8 py-16">
      {/* HEADING */}
      <div className="w-full mx-auto text-center flex flex-col justify-center items-center mb-12">
        <h1 className="text-3xl md:text-4xl font-semibold">
          Inbound Communication <br />
          So Easy, It's <span className="text-[#243D90]">JustTawk</span>
        </h1>
        <p className="text-md mt-3">
          Never Miss a Customer Again – Stay Connected <br />
          24/7 with JustTawk!
        </p>
      </div>

      {/* CARDS */}
      <div className="w-full mt-[5%] flex gap-8 justify-center items-center flex-wrap">
        {cards.map((card, index) => (
           <Card key={index} {...card} />
        ))}
      </div>
    </section>
  );
}