export default function Section5() {
  const features = [
    { title: "Call Recording", desc: "Monitor and analyze past calls for quality assurance." },
    { title: "CRM Dashboard", desc: "Track customer relationships with a centralized dashboard." },
    { title: "Multichannel Tracking", desc: "View all customer interactions across multiple platforms in real time." },
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT - IMAGE */}
        <div className="flex justify-center">
          <img
            src="https://justtawk.com/images/solution-img-01.png"
            alt="Reporting & Tracking"
            className="w-full max-w-md h-auto object-contain drop-shadow"
          />
        </div>

        {/* RIGHT - TEXT (left-aligned) */}
        <div className="flex flex-col gap-4 text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-[#332C5C]">Reporting & Tracking</h2>
          <h3 className="text-xl md:text-2xl font-semibold text-[#3F2F5C]">Gain Actionable Insights</h3>
          <p className="text-gray-700">Stay on top of your customer interactions with data-driven insights.</p>

          <h3 className="text-md md:text-xl font-semibold text-[#3F2F5C] mt-2">Key Features</h3>
          <ul className="mt-2 space-y-3">
            {features.map((f, i) => (
              <li key={i} className="flex items-baseline gap-3">
                {/* bullet aligned with first line of text */}                
                <span className="w-2 h-2 bg-[#3F2F5C] rounded-full mt-1.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 inline">{f.title}</h4>
                  <span className="text-sm text-gray-600 ml-2">{f.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}