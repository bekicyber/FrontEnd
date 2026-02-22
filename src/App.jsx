import React from "react";
import MainContent from "./infnova/main";
import Navbar from "./infnova/Nav";
import Footer from "./infnova/footer";
import AboutCourse from "./infnova/AboutCourse";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<MainContent />} />
        <Route path="/course/:id" element={<AboutCourse />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
