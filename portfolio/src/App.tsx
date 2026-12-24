import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import Components
import Navbar from "./components/custom/Navbar";
import Home from "./pages/Home";
import About from "./components/custom/About";
import Project from "./components/custom/Project";
import Achievement from "./components/custom/Achievement";

// Importing TwinklingStars
import TwinklingStars from "./components/custom/Animation";
import Chatbot from "./components/custom/Chatbot";
import Resume from "./pages/Resume";

function App() {
  return (
    <Router basename="/">
      {/* <CustomCursor /> */}
      {/* Background stars */}
      <div className="fixed inset-0 -z-10">
        <TwinklingStars />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Navbar */}
        <Navbar />

        <div className="pt-20">
          {/* Define Routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Project />} />
            <Route path="/achievement" element={<Achievement />} />
            <Route path="/resume" element={<Resume />} />
          </Routes>
          <Chatbot />
        </div>
      </div>

      {/* Footer Section */}
      <footer className=" text-gray-400 py-6 text-center">
        <p className="text-sm">
          &copy;{new Date().getFullYear()} Sonu Thapa Magar. All rights
          reserved.
        </p>
      </footer>
    </Router>
  );
}

export default App;
