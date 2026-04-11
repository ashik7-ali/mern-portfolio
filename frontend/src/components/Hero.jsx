import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/profile.jpeg";
import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-start pt-20">
      <motion.section
       id="home"
       initial={{ opacity: 0, y: 50 }}
       whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: false, margin: "-100px" }}
       transition={{ duration: 0.8 }}
>

      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-36 w-full 
                flex flex-col md:flex-row 
                items-start justify-between 
                gap-16 md:gap-28">

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          {/* NAME + TITLE (TIGHT GROUP) */}
          <div className="space-y-2">
              <p className="text-gray-400 text-xs tracking-[0.2em]">
              FULL STACK DEVELOPER
            </p>
              <h1 className="text-[clamp(2.5rem,6vw,4rem)] font-semibold leading-[1.1]">
               Hi,
              </h1>
              <h1 className="text-[clamp(2.5rem,6vw,4rem)] font-semibold leading-[1.1] whitespace-nowrap">
               I'am Liyakath Ali
              </h1>
           
           <div className="text-[clamp(2.5rem,6vw,3rem)] text-gray-400 leading-[1.05]">
           <TypeAnimation
               sequence={[
              "Web Developer", 2000,
              "MERN Developer", 2000,
              "Frontend Developer", 2000,
                ]}
                cursor={true}
              speed={50}
              repeat={Infinity}
              
                />
         </div>
          </div>

          {/* DESCRIPTION */}
          <p className="text-gray-500 mt-6 max-w-md text-sm leading-relaxed">
            I build modern, scalable web applications using React, Node.js, and MongoDB, focusing on performance, clean architecture, and seamless user experiences.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex gap-6">
            <a href="#contact">
            <button className="bg-white/10 px-5 py-2 rounded-md text-sm hover:bg-white/20 transition">
              Contact me
            </button>
            </a>

          </div>

          <div className="mt-6 flex gap-5">

  <a 
    href="https://github.com/ashik7-ali"
    target="_blank"
    className="text-gray-400 hover:text-white transition"
  >
    <FaGithub size={22} />
  </a>

  <a 
    href="https://linkedin.com/in/liyakathali7"
    target="_blank"
    className="text-gray-400 hover:text-white transition"
  >
    <FaLinkedin size={22} />
  </a>

</div>

        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1}}
        >
          <img
          src={profile}
          alt="profile"
             className="w-full max-w-[500px] h-[500px]
             object-cover object-top 
             grayscale contrast-125 brightness-100"
/>
        </motion.div>

      </div>
      </motion.section>
    </section>
  );
};

export default Hero;