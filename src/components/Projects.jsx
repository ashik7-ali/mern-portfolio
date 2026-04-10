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
    <section id="projects" ref={ref} className="py-24">

      {/* HEADING */}
      <motion.h2
        style={{ opacity }}
        className="text-4xl font-semibold text-center mb-16"
      >
        Projects
      </motion.h2>

      {/* PROJECT ROW */}
      <motion.div
        style={{ opacity }}
        className="flex flex-col md:flex-row w-full"
      >

        {projects.map((project, index) => (
          <div
            key={index}
            className="w-full md:w-1/2 border border-white/10"
          >

            {/* CONTENT */}
            <div className="flex flex-col-reverse md:flex-row h-full">

              {/* TEXT LEFT */}
              <div className="flex-1 p-6 flex flex-col justify-center">
            {project.points.map((point, i) => (
              <p key={i} className="text-gray-400 text-sm">
                • {point}
                </p>
              ))}

                {/* CLICKABLE TITLE */}
                <a
                  href={project.live}
                  target="_blank"
                  className="text-white text-lg font-medium hover:underline"
                >
                  {project.title}
                </a>

              </div>

              {/* IMAGE RIGHT */}
              <div className="flex-1 overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

            </div>

          </div>
        ))}

      </motion.div>

    </section>
  );
}

export default Projects;