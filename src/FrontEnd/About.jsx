import React from "react";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            About Us
          </h1>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            We are dedicated to providing high-quality courses that empower
            students with practical skills and real-world knowledge.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="bg-white shadow-md rounded-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600">
              Our mission is to make education accessible, practical, and
              career-focused. We help students grow their skills and build
              confidence in their professional journey.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-600">
              Our vision is to become a leading learning platform that creates
              real impact by combining technology, innovation, and expert
              mentorship.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl shadow-md">
              <CheckCircle className="text-orange-600 mx-auto mb-4" size={40} />
              <h3 className="font-semibold text-lg mb-2">Practical Learning</h3>
              <p className="text-gray-600 text-sm">
                Hands-on projects and real-world examples.
              </p>
            </div>

            <div className="p-6 rounded-xl shadow-md">
              <CheckCircle className="text-orange-600 mx-auto mb-4" size={40} />
              <h3 className="font-semibold text-lg mb-2">Expert Instructors</h3>
              <p className="text-gray-600 text-sm">
                Learn from experienced professionals.
              </p>
            </div>

            <div className="p-6 rounded-xl shadow-md">
              <CheckCircle className="text-orange-600 mx-auto mb-4" size={40} />
              <h3 className="font-semibold text-lg mb-2">Career Focused</h3>
              <p className="text-gray-600 text-sm">
                Skills designed to help you succeed in the job market.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Start Your Learning Journey Today
          </h2>
          <p className="text-gray-600 mb-8">
            Join hundreds of students improving their skills with us.
          </p>
          <button
            onClick={() => navigate("/course")}
            className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Explore Courses
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
