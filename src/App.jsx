import React from "react";
import Navbar from "./FrontEnd/Navbar";
import Hero from "./FrontEnd/Hero";
import { Route, Routes } from "react-router-dom";
import Course from "./FrontEnd/Course";
import Footer from "./FrontEnd/Footer";
import CourseDetail from "./FrontEnd/CourseDetail";
import About from "./FrontEnd/About";
import Contact from "./FrontEnd/Contact";
import SignIn from "./FrontEnd/Signin";
import Register from "./FrontEnd/Register";

function App() {
  return (
    <>
      <div className="bg-gray-200">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Navbar /> <Hero /> <Course />
              </>
            }
          />
          <Route
            path="/course"
            element={
              <>
                <Navbar /> <Hero /> <Course />
              </>
            }
          />
          <Route
            path="/course/:id"
            element={
              <>
                <CourseDetail />
              </>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/Register" element={<Register />} />
        </Routes>

        <Footer />
      </div>
    </>
  );
}

export default App;
