import indiaFlag from "../../assets/images/india-flag.png";
import uaeFlag from "../../assets/images/uae-flag.png";
import { useRegion } from "../../context/RegionContext";

export default function TopBar() {
  const { region, setRegion } = useRegion();
  const flag = region === "india" ? indiaFlag : uaeFlag;

  return (
    <div className="w-full bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-start">
        <div className="flex items-center gap-2 text-[11px] sm:text-xs tracking-wide">
          <p className="whitespace-nowrap ">Talk to Sales :</p>
          <img 
            src={flag} 
            alt="flag logo" 
            className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" 
          />
          <span className="whitespace-nowrap">
            {region === "india" ? "+91 9575888788" : "+971 34534656564"}
          </span>
        </div>
      </div>
    </div>
  );
}