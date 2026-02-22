import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlarmClock, Search, StarIcon } from "lucide-react";
import { BsPeople } from "react-icons/bs";
import courses from "./course";

const MainContent = () => {
  const [text, setText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const navigate = useNavigate();

  const filteredData = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(text.toLowerCase()) ||
      course.instructor.toLowerCase().includes(text.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;
    const matchesLevel =
      selectedLevel === "All" || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <main className="bg-gray-200">
      <div>
        {/* Hero */}
        <div className="bg-orange-600 px-5 py-20 text-white">
          <h1 className="text-5xl sm:text-7xl font-medium">
            Explore Our Courses
          </h1>
          <p className="mt-5 text-xl sm:text-2xl">
            Master new skills with expert-led courses designed for the modern
            <br />
            learner. Start your learning journey today with INFNOVA Academy.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-7xl mx-auto md:px-9 py-10 bg-gray-200">
          <div className="flex flex-col md:flex-row items-center gap-4 bg-white rounded-2xl border border-gray-200 px-6 py-6 shadow-sm w-full">
            <div className="relative w-full flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search courses, instructors..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full outline-none border border-gray-300 rounded-xl py-3 pl-12 pr-4 focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="flex gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none w-32 md:w-40 text-sm text-gray-500"
              >
                <option value="All">All Categories</option>
                {[...new Set(courses.map((c) => c.category))].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none w-32 md:w-40 text-sm text-gray-500"
              >
                <option value="All">All Levels</option>
                {[...new Set(courses.map((l) => l.level))].map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Showing Courses */}
        <div className="mx-8 sm:mx-10 lg:mx-38">
          <p className="text-black">
            Showing {filteredData.length} of {courses.length}
          </p>
        </div>

        {/* Course Cards */}
        <div className="max-w-7xl mx-auto px-0 py-8 bg-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData.map((course) => (
              <div
                key={course.id}
                id="courses"
                onClick={() => navigate(`/course/${course.id}`)}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mx-auto w-full max-w-[350px] cursor-pointer"
              >
                <div className="relative h-50 w-full">
                  <img
                    src={course.thumbnail}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute top-2 right-2 ${
                      course.level === "Beginner"
                        ? "bg-green-100/90 text-green-700"
                        : course.level === "Intermediate"
                        ? "bg-blue-100/90 text-blue-700"
                        : "bg-purple-100/90 text-purple-700"
                    } text-[10px] font-bold px-2 py-0.5 rounded-md`}
                  >
                    {course.level}
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-orange-500 text-[10px] font-bold uppercase">
                    {course.category}
                  </p>
                  <h2 className="mt-1 text-base font-bold text-gray-900 leading-snug line-clamp-2 h-10">
                    {course.title}
                  </h2>
                  <p className="mt-2 text-xs text-gray-500">
                    Instructor:{" "}
                    <span className="text-gray-700 font-medium">
                      {course.instructor}
                    </span>
                  </p>

                  <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
                    <div className="flex gap-3 text-gray-400">
                      <p className="flex items-center gap-1 text-[11px]">
                        <AlarmClock size={14} /> {course.duration}
                      </p>
                      <p className="flex items-center gap-1 text-[11px]">
                        <BsPeople size={14} />{" "}
                        {course.enrolled.toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-bold text-gray-800">
                      <StarIcon
                        size={14}
                        className="text-yellow-400 fill-current"
                      />
                      {course.rating}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;
