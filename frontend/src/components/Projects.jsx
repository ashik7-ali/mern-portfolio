import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import weatherImg from "../assets/weather.png";
import kanbanImg from "../assets/kanban.png";

function Projects() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0, 1, 1, 0]
  );

  const projects = [
    {
      title: "Weather Dashboard",
      img: weatherImg,
      live: "https://weatherresult.netlify.app",
      points: [
        "Fetches real-time weather data using API integration",
        "Displays temperature, conditions, and location-based results",
        "Responsive UI with clean and modern design",
        "Optimized data handling and error management",
      ],
    },
    {
      title: "Kanban Flow",
      img: kanbanImg,
      live: "https://kanbanflow-77.netlify.app",
      points: [
        "Drag-and-drop task management system",
        "Organizes tasks into stages (Todo, In Progress, Done)",
        "Dynamic state updates with smooth user interaction",
        "Built for productivity and workflow efficiency",
      ],
    },
  ];

  return (
    <section id="projects" ref={ref} className="py-24 px-6 md:px-16">

      {/* HEADING */}
      <motion.h2
        style={{ opacity }}
        className="text-4xl font-semibold text-center mb-16"
      >
        Projects
      </motion.h2>

      {/* GRID */}
      <motion.div
        style={{ opacity }}
        className="grid grid-cols-1 md:grid-cols-2 gap-10"
      >

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition"
          >

            {/* IMAGE TOP */}
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-[220px] object-cover"
            />

            {/* TEXT BELOW */}
            <div className="p-6">

              {/* TITLE */}
              <a
                href={project.live}
                target="_blank"
                className="text-lg font-semibold hover:underline"
              >
                {project.title}
              </a>

              {/* POINTS */}
              <div className="mt-3 space-y-1 text-gray-400 text-sm">
                {project.points.map((point, i) => (
                  <p key={i}>• {point}</p>
                ))}
              </div>

            </div>

          </div>
        ))}

      </motion.div>

    </section>
  );
}

export default Projects;