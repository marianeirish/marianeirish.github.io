import { useEffect, useState } from "react";

function Navbar() {
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
  const sections = document.querySelectorAll("section");

  const handleScroll = () => {
    let current = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    if (window.scrollY < 200) {
      current = "home";
    }

    setActiveSection(current);
  };

  window.addEventListener("scroll", handleScroll);

  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#0B0A12]/80 backdrop-blur-md border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">
             <span className="text-white">&lt;</span>
             <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                 PORTFOLIO
             </span>
             <span className="text-white">&gt;</span>
        </h1>

        {/* Navigation */}
        <ul className="hidden md:flex gap-8">

  <li>
    <a
      href="#"
      className={`transition ${
        activeSection === "home"
          ? "text-pink-500 font-semibold"
          : "text-gray-300 hover:text-pink-400"
      }`}
    >
      Home
    </a>
  </li>

  <li>
    <a
      href="#about"
      className={`transition ${
        activeSection === "about"
          ? "text-pink-500 font-semibold"
          : "text-gray-300 hover:text-pink-400"
      }`}
    >
      About
    </a>
  </li>

  <li>
    <a
      href="#skills"
      className={`transition ${
        activeSection === "skills"
          ? "text-pink-500 font-semibold"
          : "text-gray-300 hover:text-pink-400"
      }`}
    >
      Skills
    </a>
  </li>

  <li>
    <a
      href="#experience"
      className={`transition ${
        activeSection === "experience"
          ? "text-pink-500 font-semibold"
          : "text-gray-300 hover:text-pink-400"
      }`}
    >
      Experience
    </a>
  </li>

  <li>
    <a
      href="#projects"
      className={`transition ${
        activeSection === "projects"
          ? "text-pink-500 font-semibold"
          : "text-gray-300 hover:text-pink-400"
      }`}
    >
      Projects
    </a>
  </li>

  <li>
    <a
      href="#contact"
      className={`transition ${
        activeSection === "contact"
          ? "text-pink-500 font-semibold"
          : "text-gray-300 hover:text-pink-400"
      }`}
    >
      Contact
    </a>
  </li>

</ul>

      </div>
    </nav>
  );
}

export default Navbar;