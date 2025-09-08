
// import { NavLink, Link } from "react-router-dom";
// import { useState } from "react";
// import RegionSelect from "./RegionSelect";
// import { navigationLinks } from "../../data/navigationLinks";
// import JustTalkLogo from "../../assets/images/just-talk-logo.png";
// import Industries from "../Navbar/Industries";
// import Features from "../Navbar/Features";
// import TopBar from "../Navbar/TopBar";

// export default function Navbar() {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [hoverTimeout, setHoverTimeout] = useState(null);

//   const handleMouseEnter = (dropdown) => {
//     if (hoverTimeout) clearTimeout(hoverTimeout);
//     setOpenDropdown(dropdown);
//   };

//   const handleMouseLeave = () => {
//     const timeout = setTimeout(() => setOpenDropdown(null), 150);
//     setHoverTimeout(timeout);
//   };

//   /* ---------- DESKTOP / LARGE TABLET ---------- */
//   const desktopNav = (
  
//     <nav className="hidden md:flex items-center justify-around px-4 sm:px-6 lg:px-10 h-[65px] bg-white shadow">
//       {/* Logo */}
//       <Link to="/" className="shrink-0">
//         <img src={JustTalkLogo} alt="JustTalk Logo" className="h-9 w-auto" />
//       </Link>

//       {/* Center links */}
//       <ul className="flex items-center gap-3 lg:gap-6 font-medium text-sm lg:text-base">
//         {navigationLinks.map((link) => {
//           if (link.label === "Industries" || link.label === "Features") {
//             const key = link.label.toLowerCase();
//             return (
//               <li
//                 key={link.label}
//                 className="relative group"
//                 onMouseEnter={() => handleMouseEnter(key)}
//                 onMouseLeave={handleMouseLeave}
//               >
//                 <span className="flex items-center gap-1 cursor-pointer hover:text-[#C26464] ">
//                   {link.label}
//                   {/* <Arrow className="w-3 h-3 fill-current" /> */}
//                 </span>

//                 {openDropdown === key && (
//                   <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white rounded-md shadow-lg z-50 px-4 py-3">
//                     {key === "industries" ? <Industries /> : <Features setOpenDropdown={setOpenDropdown} />}
//                   </div>
//                 )}
//               </li>
//             );
//           }

//           return (
//             <li key={link.label}>
//               <NavLink
//                 to={link.path}
//                 className={({ isActive }) =>
//                   isActive ? "text-[#C26464]" : "text-black hover:text-[#C26464]"
//                 }
//               >
//                 {link.label}
//               </NavLink>
//             </li>
//           );
//         })}
//       </ul>

//       {/* Right buttons */}
//       <div className="flex items-center gap-2 lg:gap-4 text-sm">
//         <RegionSelect />
//         <NavLink
//           to="https://app.justtawk.com/"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="text-black bg-[#E7E6E6] rounded-2xl px-4 py-1 "
//         >
//           Login
//         </NavLink>
//         <NavLink
//           to="https://app.justtawk.com/"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="text-white hover:underline bg-[#EC8D36] rounded-2xl px-4 py-1"
//         >
//           Free Demo
//         </NavLink>
//       </div>
//     </nav>
//   );

//   /* ---------- MOBILE MENU ---------- */
//   const mobileNav = (
//     <>
//       {/* Top bar */}
//       <div className="flex md:hidden items-center justify-between px-4 h-[65px] bg-white shadow">
//         <Link to="/">
//           <img src={JustTalkLogo} alt="Logo" className="h-9 w-auto" />
//         </Link>

//         {/* Hamburger */}
//         <button
//           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           className="p-2 rounded-md text-gray-700 focus:outline-none"
//         >
//           <span className="sr-only">Menu</span>
//           {mobileMenuOpen ? (
//             <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           ) : (
//             <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           )}
//         </button>
//       </div>

//       {/* Drawer */}
//       {mobileMenuOpen && (
//         <div className="md:hidden bg-white ">
//           <ul className="flex flex-col gap-3 px-4 py-4 text-sm">
//             {navigationLinks.map((link) => (
//               <li key={link.label}>
//                 {link.label === "Industries" || link.label === "Features" ? (
//                   <details className="group">
//                     <summary className="flex justify-between items-center cursor-pointer">
//                       {link.label}
//                       {/* <Arrow className="w-3 h-3 fill-current group-open:rotate-180 transition-transform" /> */}
//                     </summary>
//                     <div className="px-2 mt-2">
//                       {link.label === "Industries" ? <Industries /> : <Features setOpenDropdown={setOpenDropdown} />}
//                     </div>
//                   </details>
//                 ) : (
//                   <NavLink
//                     to={link.path}
//                     onClick={() => setMobileMenuOpen(false)}
//                     className={({ isActive }) =>
//                       isActive ? "text-[#C26464] font-medium" : "text-black"
//                     }
//                   >
//                     {link.label}
//                   </NavLink>
//                 )}
//               </li>
//             ))}

//             <li className=" pt-3">
//               <RegionSelect />
//             </li>
//             <li>
//               <NavLink
//                 to="https://app.justtawk.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className=" text-black text-black bg-[#E7E6E6] rounded-2xl px-4 py-1"
//               >
//                 Login
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 to="https://app.justtawk.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className=" text-white hover:underline bg-[#EC8D36] rounded-2xl px-4 py-1"
//               >
//                 Free Demo
//               </NavLink>
//             </li>
//           </ul>
//         </div>
//       )}
//     </>
//   );

//   return (
//     <>
//       <TopBar />
//       {desktopNav}
//       {mobileNav}
//     </>
//   );
// }



import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import RegionSelect from "./RegionSelect";
import { navigationLinks } from "../../data/navigationLinks";
import JustTalkLogo from "../../assets/images/just-talk-logo.png";
import Industries from "../Navbar/Industries";
import Features from "../Navbar/Features";
import TopBar from "../Navbar/TopBar";

// Arrow component for dropdowns
const Arrow = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdowns, setMobileDropdowns] = useState({});
  const [hoverTimeout, setHoverTimeout] = useState(null);

  const handleMouseEnter = (dropdown) => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    setOpenDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => setOpenDropdown(null), 150);
    setHoverTimeout(timeout);
  };

  const toggleMobileDropdown = (dropdown) => {
    setMobileDropdowns(prev => ({
      ...prev,
      [dropdown]: !prev[dropdown]
    }));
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
                <span className="flex items-center gap-1 cursor-pointer hover:text-[#C26464]">
                  {link.label}
                  <Arrow className="w-4 h-4 fill-current" />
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
                  isActive ? "text-[#C26464]" : "text-black hover:text-[#C26464]"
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
          to="https://app.justtawk.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black bg-[#E7E6E6] rounded-2xl px-4 py-1"
        >
          Login
        </NavLink>
        <NavLink
          to="https://app.justtawk.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:underline bg-[#EC8D36] rounded-2xl px-4 py-1"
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

      {/* Mobile Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed top-0 left-0 w-80 h-full bg-white shadow-xl overflow-y-auto">
            {/* Close button */}
            <div className="flex justify-start p-4">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Menu items */}
            <div className="px-6 py-4 space-y-6">
              {navigationLinks.map((link) => (
                <div key={link.label}>
                  {link.label === "Industries" || link.label === "Features" ? (
                    <div>
                      <button
                        onClick={() => toggleMobileDropdown(link.label.toLowerCase())}
                        className="flex items-center justify-between w-full text-left text-lg font-medium text-gray-900 hover:text-[#C26464]"
                      >
                        <span className={link.label === "Industries" ? "text-[#C26464]" : ""}>
                          {link.label}
                        </span>
                        <Arrow 
                          className={`w-5 h-5 transition-transform ${
                            mobileDropdowns[link.label.toLowerCase()] ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                      
                      {mobileDropdowns[link.label.toLowerCase()] && (
                        <div className="mt-4 pl-4">
                          {link.label === "Industries" ? (
                            <Industries />
                          ) : (
                            <Features setOpenDropdown={setOpenDropdown} />
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <NavLink
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `block text-lg font-medium ${
                          isActive ? "text-[#C26464]" : "text-gray-900 hover:text-[#C26464]"
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  )}
                </div>
              ))}

              {/* Login and Free Demo buttons */}
              <div className="space-y-4 pt-6 border-t">
                <NavLink
                  to="https://app.justtawk.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-lg font-medium text-[#EC8D36] hover:text-[#d47429]"
                >
                  Login
                </NavLink>
                <NavLink
                  to="https://app.justtawk.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-lg font-medium text-[#EC8D36] hover:text-[#d47429]"
                >
                  Free Demo
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );

  return (
    <>
      <TopBar />
      {desktopNav}
      {mobileNav}
    </>
  );
}