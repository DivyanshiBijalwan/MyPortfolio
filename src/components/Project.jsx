import { Link } from "react-router-dom";

import zenith1 from "../assets/projects/zenith-1.png";
import neuro1 from "../assets/projects/neurotrack-1.png";

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        <p className="text-[#8B5CF6] text-3xl italic text-center mb-3">
          My Work
        </p>

        <h2 className="text-5xl font-extrabold text-center mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Zenith Studio */}
          <div className="bg-[#FAF7FF] rounded-3xl overflow-hidden border border-purple-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

            <img
              src={zenith1}
              alt="Zenith Studio"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">
                Zenith Studio
              </h3>

              <p className="text-slate-600 mb-4">
                A modern agency website focused on branding,
                web design, and digital experiences with a
                premium user interface and responsive design.
              </p>

              <div className="flex gap-2 flex-wrap mb-5">
                <span className="bg-purple-100 px-3 py-1 rounded-full">
                  React
                </span>

                <span className="bg-purple-100 px-3 py-1 rounded-full">
                  CSS
                </span>

                <span className="bg-purple-100 px-3 py-1 rounded-full">
                  JavaScript
                </span>
              </div>

              <Link
                to="/project/zenith"
                className="inline-block px-5 py-3 bg-[#8B5CF6] text-white rounded-xl hover:bg-[#7C3AED] transition-all"
              >
                View Details →
              </Link>
            </div>

          </div>

          {/* NeuroTrack */}
          <div className="bg-[#FAF7FF] rounded-3xl overflow-hidden border border-purple-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

            <img
              src={neuro1}
              alt="NeuroTrack"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">
                NeuroTrack
              </h3>

              <p className="text-slate-600 mb-4">
                Brain performance analyzer featuring memory,
                reaction, and focus-based challenges with
                interactive analytics and performance tracking.
              </p>

              <div className="flex gap-2 flex-wrap mb-5">
                <span className="bg-purple-100 px-3 py-1 rounded-full">
                  React
                </span>

                <span className="bg-purple-100 px-3 py-1 rounded-full">
                  JavaScript
                </span>

                <span className="bg-purple-100 px-3 py-1 rounded-full">
                  CSS
                </span>
              </div>

              <Link
                to="/project/neurotrack"
                className="inline-block px-5 py-3 bg-[#8B5CF6] text-white rounded-xl hover:bg-[#7C3AED] transition-all"
              >
                View Details →
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Projects;