import { Routes, BrowserRouter as Router, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

//Bundler look for a file named pages.js/jsx, if not found
// Assumes pages is a directory
// Inside that folder it automatically looks for index.js/.jsx/.ts
import { Home, About, Contact, Projects } from "./pages";
import SoundSwitch from "./components/SoundSwitch";

const App = () => {
  return (
    <main className="bg-slate-300/20 h-full">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <SoundSwitch />
      </Router>
    </main>
  );
};

export default App;
