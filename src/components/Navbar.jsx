const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md z-50 border-b border-purple-100">
      <div className="max-w-6xl mx-auto px-8 py-5 flex justify-between items-center">
        <h1 className="font-bold text-xl text-purple-600">
          DIVYANSHI
        </h1>

        <div className="flex gap-8 text-slate-700">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;