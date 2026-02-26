import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 mt-20">
      <div className="flex flex-col sm:flex-row items-start justify-evenly px-5">
        <div className="mt-10">
          <h1 className="text-xl text-white font-medium">INFNOVA Academy</h1>
          <p className="mt-3 sm:mt-6 max-w-sm">
            Empowering learners worldwide with cutting-edge technology courses.
            Start your journey to success with expert-led training.
          </p>
        </div>

        <div className="mt-10">
          <h1 className="text-xl text-white font-medium">Quick Links</h1>
          <ul className="mt-3 sm:mt-6">
            <li>About Us</li>
            <li>Courses</li>
            <li>Instructors</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="mt-10">
          <h1 className="text-xl text-white font-medium">Support</h1>
          <ul className="mt-3 sm:mt-6">
            <li>Help Center</li>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>FAQ</li>
          </ul>
        </div>
      </div>

      {/* bottom  */}
      <div className="border-t border-gray-500 text-center pt-4 mt-10">
        <h1>© 2026 INFNOVA Technologies. All rights reserved.</h1>
      </div>
    </footer>
  );
};

export default Footer;
