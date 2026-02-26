import React, { useState } from "react";
import { AlarmClock, Clock, Search, Star } from "lucide-react";
import courses from "./courses";
import { BsPeople } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const Course = () => {
  const [text, setText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const navigate = useNavigate();

  const filteredData = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(text.toLowerCase()) ||
      c.instructor.toLowerCase().includes(text.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || c.category === selectedCategory;
    const matchesLevel = selectedLevel === "All" || c.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <main id="course">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        <div className="bg-white flex flex-col sm:flex-row items-center mt-15 px-5 sm:px-3 md:px-0 py-5 rounded-2xl shadow-sm w-full">
          {/* search menu  */}
          <div className="flex items-center w-full flex-grow relative px-5">
            <Search className="absolute left-8 top-1/3 -translate-y-1/30 w-6 h-6 text-gray-400" />
            <input
              type="text"
              placeholder="Search course, instructors..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="border border-gray-300 outline-none focus:border-blue-400 w-full pl-12 py-4 rounded-xl"
            />
          </div>

          {/* option menu  */}

          <div className="flex flex-col sm:flex-row w-full sm:w-auto mt-5 px-5 sm:mt-0 sm:-px-0 gap-4 sm:pr-5">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-300 text-sm text-gray-500 outline-none rounded-xl px-4 py-3 rouded-2xl bg-white"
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
              className="border border-gray-300 text-sm text-gray-500 outline-none rounded-xl px-4 py-3 rouded-2xl bg-white"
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

      {/* showing course length  */}

      {/* courses Grid  */}

      <div id="course" className="max-w-7xl mx-auto px-5 my-10">
        <div>
          <p className="px-7 text-gray-500 text-xl text-center sm:text-left">
            Showing <span className="text-gray-700">{filteredData.length}</span>{" "}
            of <span className="text-gray-700">{courses.length}</span> course
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 justify-items-center gap-5 mt-8">
          {filteredData.map((c) => (
            <div
              key={c.id}
              onClick={() => navigate(`/course/${c.id}`)}
              className="w-full cursor-pointer max-w-[340px] bg-white rounded-xl shadow-md"
            >
              {/* image */}
              <div className="flex relative overflow-hidden">
                <img
                  src={c.thumbnail}
                  alt="first image"
                  className="h-50 w-full object-cover rounded-t-xl"
                />
                <p
                  className={`absolute top-2 right-2 ${
                    c.level === "Beginner"
                      ? "bg-green-100/90 text-green-700"
                      : c.level === "Intermediate"
                      ? "bg-blue-100/90 text-blue-700"
                      : "bg-purple-100/90 text-purple-700"
                  } text-[10px] font-bold px-2 py-0.5 rounded-md`}
                >
                  {c.level}
                </p>
              </div>

              {/* text */}
              <div className="px-5">
                <p className="text-orange-500 font-medium mt-5">{c.category}</p>
                <h1 className="text-xl font-medium mt-5">{c.title}</h1>
                <p className="mt-5 text-gray-600 text-sm font-medium">
                  Instructor:{" "}
                  <span className="text-gray-500">{c.instructor}</span>
                </p>
              </div>
              {/* icons text  */}
              <div className="flex justify-between items-center border-t border-gray-400 text-gray-500 mt-4 pt-3 pb-5 px-5">
                {/* first icon&text  */}
                <div className="flex gap-5 items-center">
                  <div className="flex items-center text-sm gap-1">
                    <Clock size={18} />
                    <p>{c.duration}</p>
                  </div>
                  <div className="flex items-center text-sm gap-1">
                    <BsPeople size={18} /> <p>{c.enrolled.toLocaleString()}</p>
                  </div>
                </div>

                {/* second text&icon  */}
                <div className="flex items-center text-sm gap-2">
                  <Star size={20} fill="yellow" color="yellow" />
                  <p>{c.rating}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Course;
