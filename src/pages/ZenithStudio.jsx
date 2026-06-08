import { Link } from "react-router-dom";

import zenith1 from "../assets/projects/zenith-1.png";
import zenith2 from "../assets/projects/zenith-2.png";
import zenith3 from "../assets/projects/zenith-3.png";
import zenith4 from "../assets/projects/zenith-4.png";

const ZenithStudio = () => {
  return (
    <div className="min-h-screen bg-[#FAF7FF] px-6 py-16">

      <div className="max-w-6xl mx-auto">

        <Link
          to="/"
          className="inline-block mb-8 text-[#8B5CF6] font-semibold hover:underline"
        >
          ← Back to Portfolio
        </Link>

        <h1 className="text-6xl font-extrabold text-[#8B5CF6] mb-6">
          Zenith Studio
        </h1>

        <p className="text-xl text-slate-600 mb-10">
          Zenith Studio is a modern digital agency website developed to showcase creative services, branding solutions, web development expertise, and social media marketing capabilities. The project focuses on delivering a premium user experience through visually engaging layouts, smooth navigation, and professional design aesthetics.

The website includes dedicated sections for services, featured projects, company information, and client engagement, allowing visitors to explore the studio's offerings in an intuitive and organized manner. Advanced design elements such as gradient effects, interactive components, responsive layouts, and modern typography create a strong visual identity that reflects the agency's creative approach.

Developed using React and contemporary frontend technologies, Zenith Studio demonstrates expertise in responsive web design, component-based architecture, user experience optimization, and modern interface development. The project highlights the ability to transform business requirements into visually appealing and functional digital experiences.

        </p>

        <div className="flex gap-3 flex-wrap mb-10">
          <span className="bg-purple-100 px-4 py-2 rounded-full">
            React
          </span>

          <span className="bg-purple-100 px-4 py-2 rounded-full">
            JavaScript
          </span>

          <span className="bg-purple-100 px-4 py-2 rounded-full">
            Tailwind CSS
          </span>
        </div>

        <a
          href="https://github.com/DivyanshiBijalwan/Zenith-Studio"
          target="_blank"
          rel="noreferrer"
          className="inline-block mb-10 px-6 py-3 bg-[#8B5CF6] text-white rounded-xl shadow-lg hover:scale-105 transition-all"
        >
          View Source Code
        </a>

        <img
          src={zenith1}
          alt="Zenith Studio Hero"
          className="w-full rounded-3xl shadow-xl mb-12"
        />

        <h2 className="text-3xl font-bold text-slate-900 mb-6">
          Project Gallery
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <img
            src={zenith2}
            alt="Zenith Studio Screenshot"
            className="rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-300"
          />

          <img
            src={zenith3}
            alt="Zenith Studio Screenshot"
            className="rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-300"
          />

          <img
            src={zenith4}
            alt="Zenith Studio Screenshot"
            className="rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-300 md:col-span-2"
          />

        </div>

      </div>

    </div>
  );
};

export default ZenithStudio;