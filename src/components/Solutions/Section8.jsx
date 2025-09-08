
const rows = [
  { feature: "Cost", traditional: "High salaries & overhead", justtawk: "₹4,999/month, no extra costs" },
  { feature: "Setup Time", traditional: "Weeks (hiring & training)", justtawk: "Instant setup in 5 minutes" },
  { feature: "Scalability", traditional: "Limited to workforce size", justtawk: "Scales instantly with demand" },
  { feature: "Multilingual Support", traditional: "Requires hiring specialists", justtawk: "Included (7 Indian languages)" },
  { feature: "Omnichannel Support", traditional: "Additional tools required", justtawk: "Fully integrated" },
];

export default function Section8() {
  return (
    <section className="bg-[#F5F7FA] px-4 md:px-8 py-16 w-full flex flex-col gap-10 items-center justify-center">
      {/* HEADING */}
      <h1 className="text-center text-3xl md:text-4xl font-medium mb-10 max-w-4xl">
        Why Businesses Choose Justtawk Over <br className="hidden md:inline" />
        Traditional Call Centers?
      </h1>

      {/* COMPARISON TABLE (centered with max-width) */}
      <div className="w-full max-w-6xl">
        {/* Table Header - Hidden on mobile, shown as labels in rows */}
        <div className="hidden md:flex bg-white rounded-t-lg border border-gray-200 p-4 font-semibold text-gray-800">
          <div className="w-1/3 px-4">Feature</div>
          <div className="w-1/3 px-4 text-center">Hiring Full-Time Staff</div>
          <div className="w-1/3 px-4 text-center">JustTawk Subscription</div>
        </div>

        {/* Table Rows */}
        <div className="bg-white rounded-b-lg md:rounded-t-none border border-gray-200 md:border-t-0 overflow-hidden">
          {rows.map((row, i) => (
            <div
              key={i}
              className={`${
                i % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              } border-b border-gray-200 last:border-b-0`}
            >
              {/* Mobile Layout */}
              <div className="md:hidden p-4 space-y-3">
                <div className="font-semibold text-gray-800 text-lg border-b border-gray-200 pb-2">
                  {row.feature}
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium text-gray-600 block mb-1">
                      Hiring Full-Time Staff:
                    </span>
                    <span className="text-gray-700">{row.traditional}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600 block mb-1">
                      JustTawk Subscription:
                    </span>
                    <span className="text-[#3F2F5C] font-semibold">{row.justtawk}</span>
                  </div>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden md:flex p-4 items-start">
                <div className="w-1/3 px-4 font-semibold text-gray-800">
                  {row.feature}
                </div>
                <div className="w-1/3 px-4 text-gray-700 text-center">
                  {row.traditional}
                </div>
                <div className="w-1/3 px-4 text-[#3F2F5C] font-semibold text-center">
                  {row.justtawk}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <p className="mt-8 text-gray-600 text-center max-w-4xl leading-relaxed">
        Scalability, affordability, and efficiency — this is why Just Tawk is the best choice
        for <br className="hidden md:inline" /> businesses looking to streamline their customer communication.
      </p>
    </section>
  );
}