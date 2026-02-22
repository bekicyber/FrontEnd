import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BiLeftArrowAlt } from "react-icons/bi";
import { BsPeople } from "react-icons/bs";
import {
  BookOpen,
  CheckCircle,
  CircleCheck,
  Clock,
  StarIcon,
  Users,
} from "lucide-react";
import courses from "./course";

const AboutCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-2xl font-bold">Course not found</h1>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-4 py-2 bg-orange-600 text-white rounded"
        >
          Back to Courses
        </button>
      </div>
    );
  }

  return (
    <>
      <section className="bg-gray-100 min-h-screen pt-20">
        {/* Navigation */}
        <div className="bg-white border-b border-gray-200">
          <div
            onClick={() => navigate("/")}
            className="max-w-7xl py-3 flex items-center space-x-2 px-4 sm:px-6 lg:px-8 cursor-pointer transition-colors"
          >
            <BiLeftArrowAlt
              size={24}
              className="text-gray-600 rounded-full hover:bg-gray-200"
            />
            <p className="text-gray-600 font-medium rounded-full px-2 hover:bg-gray-200">
              Back to Courses
            </p>
          </div>
        </div>

        {/* Hero */}
        <div className="bg-orange-600 text-white bg-gradient-to-r from-orange-600 to-orange-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
            <div className="w-full lg:w-2/3 order-2 lg:order-1">
              <p className="text-orange-100 text-lg sm:text-xl font-medium uppercase tracking-wide">
                {course.category}
              </p>
              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                {course.title}
              </h1>
              <p className="mt-6 text-orange-50 text-base sm:text-lg max-w-2xl leading-relaxed">
                {course.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:flex items-center mt-8 gap-4 lg:gap-8">
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-orange-200" />
                  <p className="text-sm sm:text-base">
                    Instructor:{" "}
                    <span className="font-bold">{course.instructor}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-orange-200" />
                  <p className="text-sm sm:text-base">{course.duration}</p>
                </div>
                <div className="flex items-center gap-2">
                  <BsPeople size={18} className="text-orange-200" />
                  <p className="text-sm sm:text-base">
                    {course.enrolled} enrolled
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StarIcon
                    size={18}
                    fill="currentColor"
                    className="text-yellow-400"
                  />
                  <p className="text-sm sm:text-base">{course.rating} rating</p>
                </div>
              </div>

              <div className="mt-8">
                <span className="bg-blue-100 backdrop-blur-md text-blue-600 border border-white/30 px-4 py-1.5 rounded-full text-sm font-semibold">
                  {course.level}
                </span>
              </div>
            </div>

            <div className="w-full lg:w-1/3 order-1 lg:order-2">
              <div className="relative">
                <div className="absolute -inset-1 bg-orange-400 rounded-lg blur opacity-25"></div>
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="relative w-full h-64 sm:h-80 lg:h-auto object-cover rounded-lg shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* What You'll Learn */}
        {course.id === "1" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-12">
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              {/* LEFT SIDE */}
              <div className="flex-1 space-y-10">
                {/* What You'll Learn */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <BookOpen size={24} className="text-orange-500" />
                    <h2 className="text-xl font-semibold">What You'll Learn</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      "AWS",
                      "CI/CD",
                      "System Design",
                      "Docker",
                      "Infrastructure",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <CircleCheck size={18} className="text-green-500" />
                        <p>{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Course Description */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
                  <h2 className="text-2xl font-semibold mb-4">
                    Course Description
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Instructor */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
                  <h2 className="text-2xl font-semibold mb-6">
                    Your Instructor
                  </h2>

                  <div className="flex flex-col md:flex-row items-start gap-6">
                    <div className="flex-shrink-0 w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      SG
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold">Samuel Getachew</h3>
                      <p className="text-gray-600 mt-2">
                        Expert Cloud Computing professional with over 10 years
                        of industry experience. Passionate about teaching and
                        helping students achieve their career goals.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE - ENROLL CARD */}
              <div className="w-full lg:w-96 lg:sticky lg:top-24">
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                  <h2 className="text-2xl font-semibold">Enroll Today</h2>

                  <p className="text-gray-500 mt-1">
                    Join{" "}
                    <span className="font-medium text-gray-700">2,015</span>{" "}
                    students already enrolled
                  </p>

                  <div className="mt-6 space-y-4">
                    <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-xl transition">
                      Enroll Now
                    </button>

                    <button className="w-full border border-orange-500 text-orange-500 hover:bg-orange-50 font-medium py-3 rounded-xl transition">
                      Add to Wishlist
                    </button>
                  </div>

                  <div className="border-t my-6"></div>

                  <h3 className="font-semibold mb-4">This course includes:</h3>

                  <ul className="space-y-3 text-gray-600">
                    {[
                      "9 weeks of content",
                      "Lifetime access",
                      "Certificate of completion",
                      "Access on mobile and desktop",
                      "Downloadable resources",
                    ].map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle className="text-green-500 w-5 h-5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default AboutCourse;
