const Hero = () => {
return ( <section className="min-h-screen flex items-center justify-center bg-[#FAF7FF] relative overflow-hidden">

  <div className="absolute top-0 right-0 w-125 h-125 bg-linear-to-r from-[#8B5CF6] to-[#C4B5FD] rounded-full blur-3xl opacity-30"></div>

  <div className="absolute bottom-0 left-0 w-100 h-100 bg-linear-to-r from-[#8B5CF6] to-[#EDE9FE] rounded-full blur-3xl opacity-30"></div>

  <div className="absolute w-212.5 h-137.5 bg-white/40 backdrop-blur-sm rounded-[40px] border border-purple-100"></div>

  <div className="text-center relative z-10 -mt-10">
    <p className="text-[#8B5CF6] text-4xl italic font-light mb-4">
      My Portfolio
    </p>

    <h1 className="text-4xl md:text-[4rem] font-extrabold text-[#0F172A] leading-none">
      DIVYANSHI
    </h1>

    <h1 className="text-4xl md:text-[4rem] font-extrabold leading-none bg-linear-to-r from-[#7C3AED] via-[#8B5CF6] to-[#C4B5FD] bg-clip-text text-transparent">
      BIJALWAN
    </h1>

    <p className="mt-6 text-xl text-slate-600">
      Frontend Developer | BCA Graduate
    </p>

    <p className="mt-4 max-w-xl mx-auto text-slate-500">
      Passionate about building responsive websites, modern user interfaces,
      and engaging digital experiences through clean and efficient code.
    </p>

    <div className="mt-8 flex justify-center gap-4">
      <button className="px-8 py-4 bg-linear-to-r from-[#7C3AED] to-[#8B5CF6] text-white rounded-2xl shadow-lg">
        View Projects
      </button>

      <button className="px-8 py-4 border border-[#8B5CF6] text-[#8B5CF6] rounded-2xl hover:bg-purple-50 transition-all">
        Contact Me
      </button>
    </div>
  </div>
</section>

);
};

export default Hero;
