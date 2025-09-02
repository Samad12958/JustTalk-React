// import React from 'react';
// import JustTalkLogo from '../assets/images/just-talk-logo.png';
// import FooterBg from '../assets/images/Footer-bg.jpg';
// import { Link } from 'react-router-dom';
// import { PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
// import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';

// const Footer = () => (
//   <footer
//     className="relative bg-cover bg-center bg-no-repeat"
//     style={{ backgroundImage: `url(${FooterBg})` }}
//   >
//     <div className="absolute inset-0 bg-[#F3F6FF]" aria-hidden="true" />

//     <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-800">
  
//       <div className="flex flex-col md:flex-row md:flex-wrap md:justify-around md:items-start gap-8 md:gap-6 lg:gap-4 text-sm">

//         <div className="flex flex-col md:flex-row md:flex-wrap md:justify-around md:items-start gap-8 md:gap-6 lg:gap-4 text-sm w-full">

//           <div className="flex-1 min-w-[180px]">
//             <div className="flex-shrink-0">
//           <img src={JustTalkLogo} alt="JustTawk" className="h-12 w-auto" />
//         </div>
//             <h3 className="font-semibold mb-3">Get in Touch</h3>
//             <ul className="space-y-3">
//               <li className="flex items-center gap-2">
//                 <PhoneIcon className="h-5 w-5" />
//                 <Link to="tel:+917389863549" className="hover:underline">
//                   +91 73898 63549
//                 </Link>
//               </li>
//               <li className="flex items-center gap-2">
//                 <EnvelopeIcon className="h-5 w-5" />
//                 <Link to="mailto:info@justtawk.com" className="hover:underline">
//                   info@justtawk.com
//                 </Link>
//               </li>
//               <li className="flex items-center gap-3 pt-2">
//                 <FaFacebookF className="h-5 w-5" />
//                 <FaInstagram className="h-5 w-5" />
//                 <FaYoutube className="h-5 w-5" />
//                 <FaLinkedinIn className="h-5 w-5" />
//               </li>
//             </ul>
//           </div>

//           {/* Solutions */}
//           <div className="flex-1 min-w-[180px]">
//             <h3 className="font-semibold mb-3">Solutions</h3>
//             <ul className="space-y-2">
//               <li><Link to="/" className="hover:underline">Omni Channel</Link></li>
//               <li><Link to="/" className="hover:underline">Support</Link></li>
//             </ul>
//           </div>

//           {/* Features */}
//           <div className="flex-1 min-w-[180px]">
//             <h3 className="font-semibold mb-3">Feature</h3>
//             <ul className="space-y-2">
//               <li><Link to="/" className="hover:underline">Affordable Price</Link></li>
//               <li><Link to="/" className="hover:underline">Zero commitments</Link></li>
//               <li><Link to="/" className="hover:underline">Communication</Link></li>
//               <li><Link to="/" className="hover:underline">Communication Handling</Link></li>
//               <li><Link to="/" className="hover:underline">Communicates 24*7</Link></li>
//             </ul>
//           </div>

//           {/* Resources */}
//           <div className="flex-1 min-w-[180px]">
//             <h3 className="font-semibold mb-3">Resources</h3>
//             <ul className="space-y-2">
//               <li><Link to="/" className="hover:underline">Blog</Link></li>
//             </ul>
//           </div>

//           {/* About JustTalk */}
//           <div className="flex-1 min-w-[180px]">
//             <h3 className="font-semibold mb-3">About JustTalk</h3>
//             <ul className="space-y-2">
//               <li><Link to="/about" className="hover:underline">About Us</Link></li>
//               <li><Link to="/contact" className="hover:underline">Contact Us</Link></li>
//             </ul>
//           </div>
//         </div>
//       </div>

  
//       <div className="flex justify-center items-center h-20 bg-[#E5EDFF] text-sm">
//         Copyright © Justtawk 2024 - 2025.
//         <span className="font-medium ml-1">All Rights Reserved.</span>
//       </div>

//     </div>
//     </footer>
// );

// export default Footer;





import React from 'react';
import JustTalkLogo from '../assets/images/just-talk-logo.png';
import FooterBg from '../assets/images/Footer-bg.jpg';
import { Link } from 'react-router-dom';
import { PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => (
  <footer
    className="relative bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: `url(${FooterBg})` }}
  >
    <div className="absolute inset-0 bg-[#F3F6FF]" aria-hidden="true" />

    {/* CONTENT SECTION */}
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-800">
      {/* 2 columns on mobile → 5 columns on md */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-8 text-sm">
        {/* Column 1 : Logo + Get in Touch */}
        <div>
          <img src={JustTalkLogo} alt="JustTawk" className="h-12 w-auto mb-4" />
          <h3 className="font-semibold mb-2">Get in Touch</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-5 w-5" />
              <Link to="tel:+917389863549" className="hover:underline">+91 73898 63549</Link>
            </li>
            <li className="flex items-center gap-2">
              <EnvelopeIcon className="h-5 w-5" />
              <Link to="mailto:info@justtawk.com" className="hover:underline">info@justtawk.com</Link>
            </li>
            <li className="flex items-center gap-3 pt-2">
              <FaFacebookF className="h-5 w-5" />
              <FaInstagram className="h-5 w-5" />
              <FaYoutube className="h-5 w-5" />
              <FaLinkedinIn className="h-5 w-5" />
            </li>
          </ul>
        </div>

        {/* Solutions */}
        <div>
          <h3 className="font-semibold mb-2">Solutions</h3>
          <ul className="space-y-1">
            <li><Link to="/" className="hover:underline">Omni Channel</Link></li>
            <li><Link to="/" className="hover:underline">Support</Link></li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h3 className="font-semibold mb-2">Feature</h3>
          <ul className="space-y-1">
            <li><Link to="/" className="hover:underline">Affordable Price</Link></li>
            <li><Link to="/" className="hover:underline">Zero commitments</Link></li>
            <li><Link to="/" className="hover:underline">Communication</Link></li>
            <li><Link to="/" className="hover:underline">Communication Handling</Link></li>
            <li><Link to="/" className="hover:underline">Communicates 24*7</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold mb-2">Resources</h3>
          <ul className="space-y-1">
            <li><Link to="/" className="hover:underline">Blog</Link></li>
          </ul>
        </div>

        {/* About JustTalk */}
        <div>
          <h3 className="font-semibold mb-2">About JustTalk</h3>
          <ul className="space-y-1">
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      {/* FULL-WIDTH BOTTOM BAR */}
    <div className="w-full flex justify-center items-center text-black h-20 bg-[#E5EDFF] text-sm px-4">
      Copyright © Justtawk 2024 - 2025.
      <span className="font-medium ml-1">All Rights Reserved.</span>
    </div>
    </div>

    
  </footer>
);

export default Footer;