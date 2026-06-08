import profile from "../assets/profile.jpeg";
const About = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div className="w-80 h-80 rounded-3xl overflow-hidden shadow-2xl border border-purple-100">
  <img
    src={profile}
    alt="Divyanshi Bijalwan"
    className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
  />
</div>

        {/* Right Side */}
        <div>
          <p className="text-[#8B5CF6] text-3xl italic mb-3">
            About Me
          </p>

          <h2 className="text-5xl font-extrabold text-slate-900 mb-6">
            Passionate Frontend Developer
          </h2>

          <p className="text-slate-600 leading-8 mb-6">
            Hi, I'm Divyanshi Bijalwan, a BCA graduate from
            Uttaranchal University. I enjoy building modern,
            responsive, and user-friendly websites using
            frontend technologies.
          </p>

          <p className="text-slate-600 leading-8 mb-8">
            I am continuously improving my skills through
            personal projects, practical learning, and exploring
            new technologies. My goal is to create impactful
            digital experiences while growing as a developer.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#FAF7FF] p-5 rounded-2xl">
              <h3 className="font-bold text-[#8B5CF6]">
                Education
              </h3>
              <p>BCA Graduate</p>
            </div>

            <div className="bg-[#FAF7FF] p-5 rounded-2xl">
              <h3 className="font-bold text-[#8B5CF6]">
                Location
              </h3>
              <p>India</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;