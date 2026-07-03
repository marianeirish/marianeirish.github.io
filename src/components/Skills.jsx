const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "C++", "JavaScript", "PHP"],
  },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Database Management",
    skills: ["MySQL", "Firebase"],
  },
  {
    title: "Networking",
    skills: ["Basic Networking Concepts (CISCO)"],
  },
  {
    title: "Embedded Systems",
    skills: ["ESP32", "Arduino", "Proteus"],
  },
  {
    title: "Tools & Technologies",
    skills: [
      "Android Studio",
      "AppSheet",
      "Arduino IDE",
      "VS Code",
      "GitHub",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#0B0A12] text-white py-32 px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center">

          <p className="text-pink-400 uppercase tracking-[0.3em]">
            TECHNICAL SKILLS
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Skills & <span className="text-pink-500">Technologies</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Technologies I've used through my internship,
            academic projects, and personal learning.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

             {skillCategories.map((category) => (

         <div
             key={category.title}
             className="bg-[#14131D] border border-pink-500/20 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 hover:border-pink-500 hover:shadow-xl">

              <h3 className="text-2xl font-semibold text-pink-400">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3 mt-6">

                {category.skills.map((skill) => (

                 <span
                   key={skill}
                   className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-gray-300 transition-all duration-300 hover:bg-pink-500 hover:text-white hover:scale-105">
               {skill}
                 </span>

                 ))}

                    </div>

        </div>

        ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;