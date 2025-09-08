const rows = [
  { label: "Criteria", inHouse: "Hiring In-House Staff", justTawk: "Choosing Just Tawk" },
  { label: "Setup Time", inHouse: "Weeks (recruiting & training)", justTawk: "5 Minutes" },
  { label: "Cost", inHouse: "High salaries & overheads", justTawk: "Affordable, predictable pricing" },
  { label: "Scalability", inHouse: "Limited to team size", justTawk: "Instantly scalable based on demand" },
  { label: "Multilingual Support", inHouse: "Requires hiring specialists", justTawk: "Included (7 Indian languages)" },
];

export default function Table() {
  return (
    <div className="w-full flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-5xl space-y-4">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className={`w-full grid font-semibold grid-cols-3 gap-4 px-6 py-6 rounded-2xl text-left text-sm md:text-base min-h-[72px] items-center ${
              idx % 2 === 0 ? "bg-[#F5F7FA]" : "bg-white"
            }`}
          >
            <div>{row.label}</div>
            <div >{row.inHouse}</div>
            <div >{row.justTawk}</div>
          </div>
        ))}
      </div>
    </div>
  );
}