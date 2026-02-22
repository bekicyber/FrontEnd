import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-6 py-10 md:px-12 lg:px-24">
      <div className="flex flex-col md:flex-row md:justify-between gap-10 border-b border-gray-500 pb-6">
        {/* first column  */}
        <div className="flex flex-col md:w-1/3">
          <h1 className="font-semibold text-2xl">INFNOVA Academy</h1>
          <p className="mt-3 text-gray-400 text-sm md:text-base">
            Empowering learners worldwide with cutting-edge technology courses.
            <br />
            Start your journey to success with expert-led training.
          </p>
        </div>

        {/* second column  */}
        <div className="flex flex-col md:w-1/6">
          <h1 className="font-semibold text-lg">Quick Links</h1>
          <ul className="flex flex-col text-gray-400 mt-3 leading-loose">
            <a href="#" className="hover:text-white transition-colors">
              About Us
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Courses
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Instructors
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Contact
            </a>
          </ul>
        </div>

        {/* third column  */}
        <div className="flex flex-col md:w-1/6">
          <h1 className="font-semibold text-lg">Support</h1>
          <ul className="flex flex-col text-gray-400 mt-3 leading-loose">
            <a href="#" className="hover:text-white transition-colors">
              Help Center
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              FAQ
            </a>
          </ul>
        </div>
      </div>

      {/* bottom */}
      <div className="text-center text-gray-400 mt-8 text-sm md:text-base">
        <p>© 2026 INFNOVA Technologies. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
