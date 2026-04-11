import { motion } from "framer-motion";
import { useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !message) {
      setStatus("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      await fetch("https://mern-backend-8it0.onrender.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      setStatus("Message sent successfully ✅");
      setName("");
      setMessage("");
    } catch (err) {
      setStatus("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="pb-0 pt-24 px-6 md:px-16 bg-black text-white">

      {/* HEADING */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-semibold text-center mb-16"
      >
        Contact Me
      </motion.h2>

      {/* FORM */}
      <div className="max-w-xl mx-auto flex flex-col gap-6">

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-3 bg-white/5 border border-white/10 rounded-md outline-none"
        />

        <input
           type="email"
           placeholder="your Email"
           value={email}
           onChange={(e) => setEmail(e.target.value)}
           className="p-3 bg-white/5 border border-white/10 rounded-md outline-none"
           />

        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="p-3 bg-white/5 border border-white/10 rounded-md outline-none h-32"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-white text-black py-2 rounded-md hover:bg-gray-300 transition"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        <p className="text-center text-sm text-gray-400">{status}</p>

      </div>

      {/* 🔥 FULL WIDTH FOOTER (YOU ASKED THIS) */}
     <div className="mt-20 w-screen relative left-1/2 -translate-x-1/2 
                bg-gray-200/80 text-black py-16 px-6 text-center">

  {/* NAME */}
  <h2 className="text-2xl font-semibold mb-2">
    Liyakath Ali
  </h2>

  {/* TAGLINE */}
  <p className="text-black-400 mb-6">
    Full Stack Developer | Building modern and scalable web applications
  </p>

  {/* SOCIAL ICONS */}
  <div className="flex justify-center gap-8 text-2xl mb-6">

    <a href="https://github.com/ashik7-ali" target="_blank">
      <FaGithub className="hover:text-gray-600 transition" />
    </a>

    <a href="https://linkedin.com/in/liyakathali7" target="_blank">
      <FaLinkedin className="hover:text-gray-600 transition" />
    </a>

    <a href="https://www.instagram.com/a_s_h_i_k.7" target="_blank">
      <FaInstagram className="hover:text-gray-600 transition" />
    </a>

    <a href="https://wa.me/917094329121" target="_blank">
      <FaWhatsapp className="hover:text-gray-600 transition" />
    </a>

    <a href="mailto:aliyakath151@gmail.com">
      <MdEmail className="hover:text-gray-600 transition" />
    </a>

  </div>

  {/* QUICK TEXT */}
  <p className="text-sm text-black-500 max-w-md mx-auto">
    Feel free to reach out for collaborations, freelance work, or just a tech discussion.
  </p>

  {/* COPYRIGHT */}
  <p className="text-sm mt-6">
    © 2026 Liyakath Ali. All rights reserved.
  </p>

</div>
    </section>
  );
}

export default Contact;