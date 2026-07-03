import { useState } from "react";

import image1 from "../assets/images/auto.png";
import image2 from "../assets/images/maize.png";

const projectImages = [
  image1,
  image2,
];

function Projects() {
    const [currentImage, setCurrentImage] = useState(0);
  return (
    <section
      id="projects"
      className="bg-[#0B0A12] text-white py-32 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center">

          <p className="text-pink-400 uppercase tracking-[0.3em]">
            Capstone Project
          </p>

          <h2 className="text-5xl font-bold mt-4">
            My <span className="text-pink-500">Project</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Project that demonstrate my skills in software development,
            embedded systems, and problem-solving.
          </p>

        </div>

        <div className="mt-20 bg-[#14131D] border border-pink-500/20 rounded-3xl p-10 transition-all duration-300 hover:-translate-y-2 hover:border-pink-500 hover:shadow-xl">

         <div className="grid lg:grid-cols-2 gap-10 items-center">

    {/* LEFT SIDE */}
<div>

  <div className="relative h-[400px] rounded-3xl overflow-hidden">

  <img
  src={projectImages[currentImage]}
  alt="AutoMaíze"
  className="w-full h-full object-cover transition-all duration-500"
/>

  {/* Previous Button */}
  <button
    onClick={() =>
      setCurrentImage(
        currentImage === 0
          ? projectImages.length - 1
          : currentImage - 1
      )
    }
    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-pink-500 transition text-white w-10 h-10 rounded-full"
  >
    ❮
  </button>

  {/* Next Button */}
  <button
    onClick={() =>
      setCurrentImage(
        currentImage === projectImages.length - 1
          ? 0
          : currentImage + 1
      )
    }
    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-pink-500 transition text-white w-10 h-10 rounded-full"
  >
    ❯
  </button>

</div>
{/* Navigation Dots */}
<div className="flex justify-center gap-2 mt-4">

  {projectImages.map((_, index) => (

    <button
      key={index}
      onClick={() => setCurrentImage(index)}
      className={`w-3 h-3 rounded-full transition-all ${
        currentImage === index
          ? "bg-pink-500 scale-125"
          : "bg-gray-500 hover:bg-gray-300"
      }`}
    />

  ))}

</div>
</div>

    {/* RIGHT SIDE */}
    <div>

      <p className="text-pink-400 font-semibold">
        Capstone Project
      </p>

      <h3 className="text-4xl font-bold mt-3">
        AutoMaíze
      </h3>

      <p className="text-gray-400 mt-4 leading-8">
        A multi-sensor embedded control system designed to automate
        corn drying and shelling while allowing farmers to monitor
        the system in real time through an mobile application.
      </p>

      <div className="flex flex-wrap gap-3 mt-8">

        <span className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20">
          Java
        </span>

        <span className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20">
          Android Studio
        </span>

        <span className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20">
          ESP32
        </span>

        <span className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20">
          Firebase
        </span>

        <span className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20">
          Arduino IDE
        </span>

      </div>

      <div className="mt-8">

        <p className="text-gray-300">
          <span className="text-pink-400 font-semibold">Role:</span>
          {" "}Project Manager & Software Developer
        </p>

      </div>

    </div>

  </div>

</div>

      </div>
    </section>
  );
}

export default Projects;