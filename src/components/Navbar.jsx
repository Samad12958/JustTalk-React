
import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import RegionSelect from "./RegionSelect";
import { navigationLinks } from "../data/navigationLinks";
import JustTalkLogo from "../assets/images/just-talk-logo.png";
import Industries from "./Industries";
import Features from "./Features";
// import Arrow from "../assets/images/arrow-01.svg"; // SVG arrow

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState(null);

  const handleMouseEnter = (dropdown) => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    setOpenDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => setOpenDropdown(null), 150);
    setHoverTimeout(timeout);
  };

  /* ---------- DESKTOP / LARGE TABLET ---------- */
  const desktopNav = (
    <nav className="hidden md:flex items-center justify-around px-4 sm:px-6 lg:px-10 h-[65px] bg-white shadow">
      {/* Logo */}
      <Link to="/" className="shrink-0">
        <img src={JustTalkLogo} alt="JustTalk Logo" className="h-9 w-auto" />
      </Link>

      {/* Center links */}
      <ul className="flex items-center gap-3 lg:gap-6 font-medium text-sm lg:text-base">
        {navigationLinks.map((link) => {
          if (link.label === "Industries" || link.label === "Features") {
            const key = link.label.toLowerCase();
            return (
              <li
                key={link.label}
                className="relative group"
                onMouseEnter={() => handleMouseEnter(key)}
                onMouseLeave={handleMouseLeave}
              >
                <span className="flex items-center gap-1 cursor-pointer">
                  {link.label}
                  {/* <Arrow className="w-3 h-3 fill-current" /> */}
                </span>

                {openDropdown === key && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white rounded-md shadow-lg z-50 px-4 py-3">
                    {key === "industries" ? <Industries /> : <Features setOpenDropdown={setOpenDropdown} />}
                  </div>
                )}
              </li>
            );
          }

          return (
            <li key={link.label}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive ? "text-[#C26464]" : "text-black"
                }
              >
                {link.label}
              </NavLink>
            </li>
          );
        })}
      </ul>

      {/* Right buttons */}
      <div className="flex items-center gap-2 lg:gap-4 text-sm">
        <RegionSelect />
        <NavLink
          to="https://app.justtawk.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black hover:underline"
        >
          Login
        </NavLink>
        <NavLink
          to="https://app.justtawk.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black hover:underline"
        >
          Free Demo
        </NavLink>
      </div>
    </nav>
  );

  /* ---------- MOBILE MENU ---------- */
  const mobileNav = (
    <>
      {/* Top bar */}
      <div className="flex md:hidden items-center justify-between px-4 h-[65px] bg-white shadow">
        <Link to="/">
          <img src={JustTalkLogo} alt="Logo" className="h-9 w-auto" />
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-md text-gray-700 focus:outline-none"
        >
          <span className="sr-only">Menu</span>
          {mobileMenuOpen ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white ">
          <ul className="flex flex-col gap-3 px-4 py-4 text-sm">
            {navigationLinks.map((link) => (
              <li key={link.label}>
                {link.label === "Industries" || link.label === "Features" ? (
                  <details className="group">
                    <summary className="flex justify-between items-center cursor-pointer">
                      {link.label}
                      {/* <Arrow className="w-3 h-3 fill-current group-open:rotate-180 transition-transform" /> */}
                    </summary>
                    <div className="px-2 mt-2">
                      {link.label === "Industries" ? <Industries /> : <Features setOpenDropdown={setOpenDropdown} />}
                    </div>
                  </details>
                ) : (
                  <NavLink
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      isActive ? "text-[#C26464] font-medium" : "text-black"
                    }
                  >
                    {link.label}
                  </NavLink>
                )}
              </li>
            ))}

            <li className=" pt-3">
              <RegionSelect />
            </li>
            <li>
              <NavLink
                to="https://app.justtawk.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-black"
              >
                Login
              </NavLink>
            </li>
            <li>
              <NavLink
                to="https://app.justtawk.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-black"
              >
                Free Demo
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </>
  );

  return (
    <>
      {desktopNav}
      {mobileNav}
    </>
  );
}