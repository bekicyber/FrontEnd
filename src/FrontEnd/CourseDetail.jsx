import React from "react";
import { BiLeftArrow, BiLeftArrowAlt } from "react-icons/bi";
import courses from "./courses";
import {
  Award,
  BadgeCheck,
  BookOpen,
  CheckCircle,
  Clock,
  Star,
} from "lucide-react";
import { BsPeople } from "react-icons/bs";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import { FaAward } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id.toString() === id);

  if (!course) {
    return (
      <div>
        <h1 className="text-center mt-20">Course not found</h1>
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
      <div>
        {/* top */}
        <div className="bg-white">
          <div
            onClick={() => navigate("/")}
            className="flex items-center cursor-pointer gap-2 mx-5 py-2 hover:text-orange-600"
          >
            <BiLeftArrowAlt size={35} /> Back to Courses
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row justify-evenly items-center bg-radial from-orange-500 from-50% to-orange-600 md:gap-10 gap-20 text-white px-10 py-20">
          {/* text  */}
          <div className="max-w-2xl">
            <p className="text-white/70">{course.category}</p>
            <h1 className="font-medium text-5xl mt-7">{course.title}</h1>
            <p className="mt-5">{course.description}</p>

            {/* icons */}
            <div className="flex flex-col sm:flex-row sm:items-center items-start mt-5 gap-2 sm:gap-10">
              <div className="flex items-center gap-2">
                <FaAward /> Instructor:
                <span className="font-medium">{course.instructor}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={20} /> {course.duration}
              </div>
              <div className="flex items-center gap-2">
                <BsPeople /> {course.enrolled.toLocaleString()}
              </div>
              <div className="flex items-center gap-2">
                <Star fill="yellow" color="yellow" /> {course.rating}
              </div>
            </div>

            {/* button */}
            <div className="mt-5">
              <button
                className={`px-4 py-1 rounded-full ${
                  course.level === "Beginner"
                    ? "bg-green-100/90 text-green-700"
                    : course.level === "Intermediate"
                    ? "bg-blue-100/90 text-blue-700"
                    : "bg-purple-100/90 text-purple-700"
                }`}
              >
                {course.level} Level
              </button>
            </div>
          </div>

          {/* image  */}
          <div>
            <img
              src={course.thumbnail}
              className="w-120 h-60 object-cover rounded-md shadow-xl"
            />
          </div>
        </div>
      </div>

      {/* course Detail two  */}
      <div>
        <div>
          <div className="flex flex-col md:flex-row justify-start lg:gap-30 items-start">
            <div className="w-full max-w-3xl px-4 sm:px-6 lg:px-8 pt-10">
              {/* Section 1: What You'll Learn */}
              <div className="bg-white rounded-xl shadow-md p-6 sm:p-10 mb-8">
                <div className="flex items-center gap-3">
                  <BookOpen
                    size={30}
                    className="text-orange-500 flex-shrink-0"
                  />
                  <h1 className="text-xl sm:text-2xl font-medium">
                    What You'll Learn
                  </h1>
                </div>

                <div className="mt-6 space-y-4">
                  {course.descriptionTwo?.map((text, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle
                        className="text-green-500 mt-1 flex-shrink-0"
                        size={20}
                      />
                      <span className="text-gray-700 text-sm sm:text-base">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2: Course Description */}
              <div className="bg-white rounded-xl shadow-md p-6 sm:p-10 mb-8">
                <h1 className="text-xl sm:text-2xl font-medium">
                  Course Description
                </h1>
                <p className="mt-5 text-gray-700 leading-relaxed text-sm sm:text-base">
                  {course.courseDescription}
                </p>
              </div>

              {/* Section 3: Your Instructor */}
              <div className="bg-white rounded-xl shadow-md p-6 sm:p-10 mb-8">
                <h2 className="text-xl sm:text-2xl font-semibold mb-8">
                  Your Instructor
                </h2>

                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
                  <div className="flex-shrink-0 w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {course.instructor
                      ?.split(" ")
                      .map((name) => name[0])
                      .join("")
                      .toUpperCase()}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">
                      {course.instructor}
                    </h3>
                    <p className="text-gray-600 mt-3 text-sm sm:text-base">
                      Expert{" "}
                      <span className="font-medium text-gray-800">
                        {course.category}
                      </span>{" "}
                      professional with over 10 years of industry experience.
                      Passionate about teaching and helping students achieve
                      their career goals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* enrollment section  */}
            <div className="max-w-4xl mb-10 sm:mb-20 px-4 sm:px-6 lg:px-8 sm:mt-10">
              <div className="bg-white rounded-xl px-10 py-10">
                <h1 className="text-4xl font-medium">Enroll Today</h1>
                <p>
                  Join
                  <span className="font-medium">
                    {" "}
                    {course.enrolled.toLocaleString()}
                  </span>{" "}
                  students already enrolled.
                </p>

                <div className="flex flex-col gap-5 mt-5">
                  <button
                    onClick={() => navigate("/Register")}
                    className="bg-orange-600 hover:bg-orange-500 cursor-pointer text-white font-medium rounded-xl py-3"
                  >
                    Enroll Now
                  </button>
                  <button className="border border-orange-600 text-orange-600 cursor-pointer rounded-xl py-3">
                    Add to Wishlist
                  </button>
                </div>

                <div className="border-t border-gray-600 mt-5 py-5 space-y-3">
                  <h1 className="font-medium">This Course includes :</h1>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-green-500" /> {course.duration}
                    of content
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-green-500" /> Lifetime access
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-green-500" /> Certificate of
                    completion
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-green-500" /> Access on mobile
                    and desktop
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-green-500" /> Downloadable
                    resources
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CourseDetail;
