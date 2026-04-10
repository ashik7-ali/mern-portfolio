import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import pro from "../assets/pro.png";

function About() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  // Heading moves from center → up
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="about" ref={ref} className="py-20 px-6 md:px-16">
      <motion.section
       id="about"
       initial={{ opacity: 0, y: 50 }}
       whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: false }}
       transition={{ duration: 0.8 }}
>

      <div className="max-w-6xl mx-auto">

        {/* HEADING (CENTER → MOVE UP) */}
        <motion.h2
          style={{ y, opacity }}
          className="text-4xl font-semibold text-center mb-12"
        >
          About Me
        </motion.h2>

        {/* CONTENT */}
        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* IMAGE LEFT */}
          <div className="flex-1 flex justify-center">
            <img
              src={pro}
              alt="about"
              className="w-[260px] md:w-[320px] h-[320px] md:h-[400px] object-cover rounded-lg grayscale"
            />
          </div>

          {/* TEXT RIGHT */}
          <div className="flex-1">
            <p className="text-gray-400 leading-relaxed mb-4">
              I’m a Full Stack MERN Developer passionate about building modern and scalable web applications. I enjoy turning ideas into real-world solutions with clean, efficient code and intuitive user experiences.
               </p>

            <p className="text-gray-400 leading-relaxed">
              I focus on writing maintainable code, improving performance, and continuously learning new technologies to stay up-to-date in the fast-evolving web development world.
               </p>
          </div>

        </div>

      </div>
      </motion.section>

    </section>
  );
}

export default About;