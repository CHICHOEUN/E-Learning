import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitch } from "lucide-react";
import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-gray-700 text-gray-200 pt-16">
      
      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* About */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">ETEC CENTER</h2>
          <p className="text-sm leading-relaxed">
            Empowering learners worldwide with high-quality online courses.
            Learn new skills, advance your career, and achieve your goals.
          </p>
          <div className="mt-4 space-y-2 text-sm">
            <p><Mail /> info@eteccenter.com</p>
            <p><Phone/> +123 456 7890</p>
            <p><MapPin /> 123 Learning St, Education City</p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:underline cursor-pointer">About Us</li>
            <li className="hover:underline cursor-pointer">Courses</li>
            <li className="hover:underline cursor-pointer">Instructors</li>
            <li className="hover:underline cursor-pointer">Blog</li>
            <li className="hover:underline cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li>Web Development</li>
            <li>Data Science</li>
            <li>Mobile Apps</li>
            <li>Design</li>
            <li>Business</li>
            <li>Marketing</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>Help Center</li>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
            <li>FAQs</li>
            <li>Career</li>
          </ul>

          {/* Newsletter */}
          <div className="mt-6">
            <p className="text-white mb-2 text-sm">
              Subscribe to Newsletter
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email..."
                className="w-full px-3 py-2 rounded-l bg-white text-gray-800 text-sm outline-none"
              />
              <button className="bg-blue-800 px-4 py-2 rounded-r text-sm text-white hover:bg-blue-900">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto flex justify-between border-t border-blue-300 mt-12 py-6 px-3 text-center text-sm">
        <p>© 2024 ETEC CENTER. All rights reserved.</p>
        <div className="flex justify-center gap-4 ">
          <Facebook size={18}   />
          <Twitch size={18} />
          <Instagram size={18} />
          <Linkedin size={18} />
        </div>
        <div>
          <p>We accept:
            <span className="font-bold ml-2">Visa, MasterCard, PayPal</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
