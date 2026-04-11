import { FaDownload } from "react-icons/fa";

function ResumeButton() {
  return (
    <a
      href="/resume.pdf"
      download
      className="fixed bottom-6 right-6 
           bg-gray-200/70 text-black 
           px-4 py-3 rounded-full 
           flex items-center gap-2
           shadow-lg 
           shadow-[0_0_20px_rgba(255,255,255,0.2)]
           hover:bg-gray-300 
           hover:scale-110
           transition 
           z-50"
           >
      <FaDownload />
      <span className="hidden md:inline">Resume</span>
    </a>
  );
}

export default ResumeButton;