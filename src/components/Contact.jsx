import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-white"
    >
      <div className="max-w-4xl mx-auto text-center">

        <p className="text-[#8B5CF6] text-3xl italic mb-3">
          Get In Touch
        </p>

        <h2 className="text-5xl font-extrabold mb-6">
          Let's Work Together
        </h2>

        <p className="text-slate-600 text-lg mb-10">
          I'm always open to discussing new projects,
          creative ideas, internships, and opportunities
          to grow as a developer.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

  <a
    href="mailto:yourmail@gmail.com"
    className="bg-[#FAF7FF] p-8 rounded-3xl border border-purple-100 hover:shadow-xl transition-all"
  >
    <FaEnvelope
      size={40}
      className="mx-auto text-[#8B5CF6] mb-4"
    />

    <h3 className="font-bold text-lg">
      Email
    </h3>

    <p className="text-slate-500 mt-2">
      Contact Me
    </p>
  </a>

  <a
    href="YOUR_GITHUB_LINK"
    target="_blank"
    rel="noreferrer"
    className="bg-[#FAF7FF] p-8 rounded-3xl border border-purple-100 hover:shadow-xl transition-all"
  >
    <FaGithub
      size={40}
      className="mx-auto text-[#8B5CF6] mb-4"
    />

    <h3 className="font-bold text-lg">
      GitHub
    </h3>

    <p className="text-slate-500 mt-2">
      View Profile
    </p>
  </a>

  <a
    href="YOUR_LINKEDIN_LINK"
    target="_blank"
    rel="noreferrer"
    className="bg-[#FAF7FF] p-8 rounded-3xl border border-purple-100 hover:shadow-xl transition-all"
  >
    <FaLinkedin
      size={40}
      className="mx-auto text-[#8B5CF6] mb-4"
    />

    <h3 className="font-bold text-lg">
      LinkedIn
    </h3>

    <p className="text-slate-500 mt-2">
      Connect With Me
    </p>
  </a>
</div>

      </div>
    </section>
  );
};

export default Contact;