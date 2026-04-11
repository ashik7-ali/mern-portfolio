import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import ResumeButton from "./components/ResumeButton";

import { useEffect, useState } from "react";

function Divider() {
  return (
    <div className="my-16 h-[1px] 
                    bg-gradient-to-r 
                    from-transparent 
                    via-white/40 
                    to-transparent" />
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white text-2xl">
        Liyakath Ali
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">

      <Navbar />

      <Hero />

      <Divider />
      <About />

      <Divider />
      <Skills />

      <Divider />
      <Experience />

      <Divider />
      <Projects />

      <Divider />
      <Contact />


      <ResumeButton />  {/* 👈 floating button */}

    </div>
  );
}

export default App;