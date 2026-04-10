
import profile from "../assets/profile.jpeg";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50
      bg-gray-200/70 backdrop-blur-md
      px-6 md:px-16 py-4"
    >
      {/* TOP BAR */}
      <div className="flex justify-between items-center">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-3">
          <img
            src={profile}
            alt="profile"
            className="w-8 h-8 rounded-full object-cover"
          />

          <h2 className="text-lg font-semibold text-black">
            Liyakath Ali
          </h2>
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-6 text-sm text-black items-center">

          <li>
            <a href="#home" className="px-3 py-1 rounded-md hover:bg-white transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="px-3 py-1 rounded-md hover:bg-white transition">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="px-3 py-1 rounded-md hover:bg-white transition">
              Skills
            </a>
          </li>

          <li>
            <a href="#experience" className="px-3 py-1 rounded-md hover:bg-white transition">
              Experience
            </a>
          </li>

          <li>
            <a href="#projects" className="px-3 py-1 rounded-md hover:bg-white transition">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="px-3 py-1 rounded-md hover:bg-white transition">
              Contact
            </a>
          </li>      

        </ul>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-black text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="mt-4 flex flex-col gap-4 text-black md:hidden">

          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
          <a href="#experience" onClick={() => setOpen(false)}>Experience</a>
          <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>

         
          </div>

      
      )}

    </nav>
  );
};

export default Navbar;