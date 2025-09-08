
export default function Card({
  index,
  image,
  heading,
  para,
  w = "340px",   // default width
  h = "130px",   // default height
}) {
  return (
    <div
      key={index}
      className="bg-white rounded-xl shadow-lg p-6 flex items-start gap-4 hover:shadow-xl transition-shadow"
      style={{ width: w, height: h }}
    >
      <img src={image} alt={heading} className="w-8 h-8 object-contain flex-shrink-0" />
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-gray-800 leading-none">{heading}</h2>
        <p className="text-gray-600">{para}</p>
      </div>
    </div>
  );
}