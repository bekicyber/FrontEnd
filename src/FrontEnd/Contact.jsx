import React from "react";

const Contact = () => {
  return (
    <div id="contact" className="min-h-screen bg-gray-100 py-16 px-6">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-10">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Contact Us</h2>
          <p className="text-gray-500 mt-3">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Form */}
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-500 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              Send Message
            </button>
          </form>

          {/* Contact Information */}
          <div className="bg-orange-600 text-white rounded-xl p-8 flex flex-col justify-center space-y-6">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Get in Touch</h3>
              <p className="text-sm">
                You can also reach us through the information below.
              </p>
            </div>

            <div>
              <p className="font-medium">📍 Address</p>
              <p className="text-sm">Addis Ababa, Ethiopia</p>
            </div>

            <div>
              <p className="font-medium">📞 Phone</p>
              <p className="text-sm">+251 9XX XXX XXX</p>
            </div>

            <div>
              <p className="font-medium">✉ Email</p>
              <p className="text-sm">info@example.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
