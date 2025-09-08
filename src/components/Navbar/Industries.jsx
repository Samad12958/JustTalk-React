import { useRegion } from "../../context/RegionContext";
import indiaIndustries from "../../data/industriesIndia.json";
import uaeIndustries from "../../data/industriesUae.json";
import { Link } from "react-router-dom";

export default function Industries() {
  const { region } = useRegion();

  const list =
    region === "india"
      ? indiaIndustries
      : [...indiaIndustries, ...uaeIndustries];

  const gridClass =
    region === "uae"
      ? "grid grid-flow-col border grid-rows-[repeat(6,auto)] gap-x-2 gap-y-1 sm:gap-x-3 sm:gap-y-2"
      : "grid grid-cols-1 gap-y-1 sm:gap-y-2";

  return (
    <div className="w-max px-2 py-2 sm:px-3 sm:py-3">
      <ul className={`${gridClass} text-xs sm:text-sm text-gray-800`}>
        {list.map((ind) => (
          <li key={ind.slug} className="whitespace-nowrap px-1 py-1 sm:px-2 sm:py-1.5">
            <Link
              to={`/industry/${ind.slug}`}
              className="hover:text-[#C26464] transition-colors duration-200"
            >
              {ind.slug}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}