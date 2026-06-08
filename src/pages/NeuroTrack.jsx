import neuro1 from "../assets/projects/neurotrack-1.png";
import neuro2 from "../assets/projects/neurotrack-2.png";
import neuro3 from "../assets/projects/neurotrack-3.png";
import neuro5 from "../assets/projects/neurotrack-5.png";
import neuro6 from "../assets/projects/neurotrack-6.png";
import neuro7 from "../assets/projects/neurotrack-7.png";

const NeuroTrack = () => {
  return (
    <div className="min-h-screen bg-[#FAF7FF] px-6 py-16">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-6xl font-extrabold text-[#8B5CF6] mb-6">
          NeuroTrack
        </h1>

        <p className="text-xl text-slate-600 mb-10">
          NeuroTrack is an interactive brain performance analysis platform designed to evaluate and improve cognitive abilities through engaging mini-games and real-time analytics. The application measures key cognitive metrics such as reaction speed, memory retention, and focus accuracy, providing users with detailed performance insights after each session.

The platform features multiple game modes, including memory challenges, word scramble puzzles, mathematical problem-solving exercises, and reaction-based tests. A comprehensive scoring and progress tracking system allows users to monitor their cognitive development over time through visual analytics, performance charts, achievement levels, and historical results.

Built with React and modern JavaScript, NeuroTrack emphasizes responsive design, smooth user interactions, and an immersive futuristic user interface inspired by cyberpunk aesthetics. The project demonstrates advanced state management, dynamic game logic, data visualization, timer-based mechanics, and interactive frontend development practices.

        </p>

        <div className="flex gap-3 flex-wrap mb-10">
          <span className="bg-purple-100 px-4 py-2 rounded-full">
            React
          </span>

          <span className="bg-purple-100 px-4 py-2 rounded-full">
            JavaScript
          </span>

          <span className="bg-purple-100 px-4 py-2 rounded-full">
            CSS
          </span>
        </div>

        <a
          href="https://github.com/DivyanshiBijalwan/NeuroTrack"
          target="_blank"
          rel="noreferrer"
          className="inline-block mb-10 px-6 py-3 bg-[#8B5CF6] text-white rounded-xl shadow-lg hover:scale-105 transition-all"
        >
          View Source Code
        </a>


        {/* Main Hero Image */}
        <img
          src={neuro1}
          alt="NeuroTrack Landing"
          className="w-full rounded-3xl shadow-xl mb-12"
        />

        <h2 className="text-3xl font-bold text-slate-900 mb-6">
          Project Gallery
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <img
            src={neuro2}
            alt="NeuroTrack Screenshot"
            className="rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-300"
          />

          <img
            src={neuro3}
            alt="NeuroTrack Screenshot"
            className="rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-300"
          />

          <img
            src={neuro5}
            alt="NeuroTrack Screenshot"
            className="rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-300"
          />

          <img
            src={neuro6}
            alt="NeuroTrack Screenshot"
            className="rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-300"
          />

          <img
            src={neuro7}
            alt="NeuroTrack Screenshot"
            className="rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-300 md:col-span-2"
          />

        </div>

      </div>

    </div>
  );
};

export default NeuroTrack;