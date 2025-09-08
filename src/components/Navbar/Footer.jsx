import React from 'react';
import JustTalkLogo from "../../assets/images/just-talk-logo.png";
import { Link } from 'react-router-dom';
import {useRegion} from "../../context/RegionContext"

export default function Footer() {
  const {region} = useRegion();



  return (
    <footer className="bg-gradient-to-br from-pink-50 to-purple-50 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-t from-pink-200/30 to-transparent rounded-full -mr-48 -mb-48"></div>
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-purple-200/20 to-transparent rounded-full -ml-32 -mt-32"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Logo and contact section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <img src={JustTalkLogo} alt="JustTawk Logo" className="h-12 w-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Get in Touch</h3>
            </div>
            
            {/* Social icons */}
            <div className="flex gap-3 mb-6">
              <Link to="https://www.facebook.com/people/Justtawk/61562313721289/" target='_main' className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </Link>
              <Link to="https://www.instagram.com/justtawkglobal/" target='_main' className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                <svg className="w-5 h-5 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.347-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </Link>
              <Link to="https://www.youtube.com/channel/UCc5Gf5AG0IBvam-tcFZUV6w" target='_main' className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </Link>
              <Link to="https://www.linkedin.com/company/justtawk/" target='_main' className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                <svg className="w-5 h-5 text-blue-700" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </Link>
            </div>
            
            {/* Contact info */}
            <div className="space-y-3 text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <span>+91 738 9863 549</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <Link to="info@justtawk.com" ><span className='hover:underline'>info@justtawk.com</span></Link>
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Solutions</h3>
            <ul className="space-y-3 text-gray-600">
              <li><Link to="#" className="hover:underline">Omni Channel</Link></li>
              <li><Link to="#" className="hover:underline">Support</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Feature</h3>
            <ul className="space-y-3 text-gray-600">
              <li><Link to="#" className="hover:underline">Affordable Price</Link></li>
              <li><Link to="#" className="hover:underline">Zero commitments</Link></li>
              <li><Link to="#" className="hover:underline">Communication Handling</Link></li>
              <li><Link to="#" className="hover:underline">Easy monitoring</Link></li>
              <li><Link to="#" className="hover:underline">Communicates 24*7</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Resources</h3>
            <ul className="space-y-3 text-gray-600">
              <li><Link to="#" className="hover:underline transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* About JustTawk */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">About JustTawk</h3>
            <ul className="space-y-3 text-gray-600">
              <li><Link to="/about" className="hover:underline transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:underline transition-colors">Contact Us</Link></li>
              {region === "uae" &&  <li><Link to="/privacy/policy" className="hover:underline transition-colors">Privacy & Policy</Link></li>}
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-gray-200 pt-8">
          <div className="text-center text-gray-600">
            <p>Copyright © Justtawk 2024 - 2025. <span className="font-semibold">All Rights Reserved.</span></p>
          </div>
        </div>
      </div>
    </footer>
  );
}

