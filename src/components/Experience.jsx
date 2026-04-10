import { motion } from "framer-motion";
import work from "../assets/work.jpg"; // add your image
import cert1 from "../assets/internship.pdf";
import cert2 from "../assets/training.pdf";

import cert1Img from "../assets/internship.jpeg";
import cert2Img from "../assets/training.jpeg";

function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-16">

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <h2 className="text-4xl font-semibold mb-16 text-center">
          Experience
        </h2>

        {/* EXPERIENCE BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row items-center gap-10"
        >

          {/* IMAGE LEFT */}
          <div className="flex-1">
            <img
              src={work}
              alt="experience"
              className="w-full max-w-md rounded-lg object-cover grayscale"
            />
          </div>

          {/* TEXT RIGHT */}
          <div className="flex-1">

         <h3 className="text-xl font-medium mb-1">
          Full Stack Developer Intern
         </h3>

         <p className="text-gray-500 text-sm mb-4">
         Zaalima Development Private Limited
         </p>

         <p className="text-gray-400 text-sm mb-4">
          Worked on developing modern web applications using the MERN stack, focusing on building responsive user interfaces and efficient backend services.
         </p>

         <ul className="text-gray-500 text-sm space-y-2">
           <li>• Built and improved frontend components using React</li>
           <li>• Assisted in backend API development using Node.js</li>
           <li>• Worked with MongoDB for data handling</li>
           <li>• Collaborated on real-world project development</li>
        </ul>

          </div>

        </motion.div>

        {/* 🔥 PREMIUM DIVIDER */}
        <div className="my-16 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
    <motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false }}
  transition={{ duration: 0.8 }}
>
        {/* CERTIFICATES */}
        <div className="max-w-6xl mx-auto">

          <h3 className="text-2xl font-medium mb-8 text-center">
            Certifications
          </h3>

      {/* CERTIFICATES */}
<div className="w-full flex flex-col md:flex-row">

  {/* CERT 1 */}
  <div className="w-full md:w-1/2 p-6 border border-white/10">

    <img
      src={cert1Img}
      alt="internship certificate"
      className="w-full h-[300px] object-cover rounded-md mb-4"
    />

    <a
      href={cert1}
      target="_blank"
      rel="noopener noreferrer"
      className="text-white text-lg hover:underline"
    >
      Internship Completion Certificate
    </a>

    <p className="text-gray-400 text-sm mt-2">
      Zaalima Development Pvt Ltd
    </p>

  </div>

  {/* CERT 2 */}
  <div className="w-full md:w-1/2 p-6 border border-white/10">

    <img
      src={cert2Img}
      alt="training certificate"
      className="w-full h-[300px] object-cover rounded-md mb-4"
    />

    <a
      href={cert2}
      target="_blank"
      rel="noopener noreferrer"
      className="text-white text-lg hover:underline"
    >
      Developer Training Certificate
    </a>

    <p className="text-gray-400 text-sm mt-2">
      MERN Stack Training
    </p>

  </div>

</div>


      </div>
      </motion.div>
      </div>
      
      
    </section>
  );
}

export default Experience;