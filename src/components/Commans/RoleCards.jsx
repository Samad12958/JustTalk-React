
export default function RoleCards({ title, subtitle, items }) {
  return (
    <section className="bg-[#F5F7FA] px-4 md:px-8 py-16">
      {/* HEADING */}
      {(title || subtitle) && (
        <div className="w-full flex flex-col gap-3 justify-center items-center text-center mb-10">
          {title && <h1 className="text-4xl font-medium">{title}</h1>}
          {subtitle && <p>{subtitle}</p>}
        </div>
      )}

      {/* CARDS */}
      <div className="w-full flex gap-5 justify-center flex-wrap px-10">
        {items.map((item) => (
          <div
            key={item.number || item.id}
            className="card bg-[#FFFFFF] min-w-[280px] w-fit h-[130px] rounded-2xl flex gap-3 items-center justify-center p-4 shadow-md hover:shadow-lg transition-shadow"
          >
            {/* NUMBER / ICON */}
            <div className="number bg-[#1962F2] text-white w-8 h-8 rounded-full flex justify-center items-center shrink-0">
              <span className="text-sm font-bold">{item.number}</span>
            </div>

            {/* TEXT */}
            <div className="text">
              <h2 className="text-base font-semibold text-gray-800">{item.heading}</h2>
              <p className="text-sm text-gray-600">{item.para}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}