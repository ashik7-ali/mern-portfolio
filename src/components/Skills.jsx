import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaDatabase
} from "react-icons/fa";

import skillsImg from "../assets/skills.png";

const skills = [
  { name: "React", level: 90, desc: "Building modern UI", icon: FaReact },
  { name: "Node.js", level: 85, desc: "Backend & APIs", icon: FaNodeJs },
  { name: "MongoDB", level: 80, desc: "Database handling", icon: FaDatabase },
  { name: "HTML", level: 95, desc: "Semantic structure", icon: FaHtml5 },
  { name: "CSS", level: 90, desc: "Responsive design", icon: FaCss3Alt },
  { name: "JavaScript", level: 95, desc: "Core logic & async", icon: FaJs },
];

function Skills() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section id="skills" ref={ref} className="py-24 px-6 md:px-16">

      {/* 🔥 HEADING (FADE IN + OUT) */}
      <motion.h2
        style={{ opacity }}
        className="text-4xl font-semibold mb-16 text-center"
      >
        Skills
      </motion.h2>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">

        {/* LEFT IMAGE */}
        <div className="flex-1 flex justify-center">
          <img
            src={skillsImg}
            alt="skills"
            className="w-full max-w-sm rounded-lg opacity-80"
          />
        </div>

        {/* RIGHT SKILLS (2 ROWS = 3 COLUMNS) */}
        <div className="flex-1 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {skills.map((skill, index) => {
            const radius = 35;
            const circumference = 2 * Math.PI * radius;
            const offset = circumference - (circumference * skill.level) / 100;
            const Icon = skill.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-4 rounded-lg bg-white/5 border border-white/10 text-center"
              >

                {/* SPEED METER (SMALLER) */}
                <div className="relative w-20 h-20 mx-auto">

                  <svg className="w-full h-full rotate-[-90deg]">

                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="5"
                      fill="transparent"
                    />

                    <motion.circle
                      cx="40"
                      cy="40"
                      r={radius}
                      stroke="white"
                      strokeWidth="5"
                      fill="transparent"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: offset }}
                      transition={{ duration: 1.2 }}
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* ICON */}
                  <div className="absolute inset-0 flex items-center justify-center text-lg text-gray-300">
                    <Icon />
                  </div>

                </div>

                <h3 className="mt-3 text-xs font-medium">{skill.name}</h3>

                <p className="text-gray-400 text-[10px]">{skill.level}%</p>

                <p className="text-gray-500 text-[10px] mt-1">
                  {skill.desc}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Skills;