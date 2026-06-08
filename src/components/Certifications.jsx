import cloud from "../assets/certificates/cloud.jpeg";
import infosecurity from "../assets/certificates/infosecurity.jpeg";
import webdev from "../assets/certificates/webdev.jpeg";

const Certifications = () => {
  const certificates = [
    {
      image: cloud,
      title: "Cloud Computing Fundamentals",
      issuer: "IBM SkillsBuild",
      year: "2026",
    },
    {
      image: webdev,
      title: "Web Development",
      issuer: "Great Learning",
      year: "2025",
    },
    {
      image: infosecurity,
      title: "Introduction to Information Security",
      issuer: "Great Learning Academy",
      year: "2024",
    },
  ];

  return (
    <section
      id="certifications"
      className="py-24 px-6 bg-[#FAF7FF]"
    >
      <div className="max-w-6xl mx-auto">

        <p className="text-[#8B5CF6] text-3xl italic text-center mb-3">
          Achievements
        </p>

        <h2 className="text-5xl font-extrabold text-center mb-4">
          Certifications
        </h2>

        <p className="text-center text-slate-500 max-w-3xl mx-auto mb-12">
          Continuous learning has helped me strengthen my skills in
          web development, cloud computing, and cybersecurity through
          industry-recognized certification programs.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {certificates.map((cert) => (
            <div
              key={cert.title}
              className="bg-white rounded-3xl overflow-hidden border border-purple-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {cert.title}
                </h3>

                <p className="text-[#8B5CF6] font-semibold">
                  {cert.issuer}
                </p>

                <p className="text-slate-500 mt-2">
                  Issued: {cert.year}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Certifications;