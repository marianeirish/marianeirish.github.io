function About() {
  return (
    <section
      id="about"
      className="bg-[#0B0A12] text-white py-32 px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center">

          <p className="text-pink-400 uppercase tracking-[0.3em]">
            Get To Know Me
          </p>

          <h2 className="text-5xl font-bold mt-4">
            About <span className="text-pink-500">Me</span>
          </h2>

        </div>

        {/* Description */}
        <div className="max-w-4xl mx-auto mt-12">

          <p className="text-gray-300 leading-9 text-lg text-center">

            I am a Computer Engineering graduate with hands-on experience in software development and IT support through my internship and academic projects. During these experiences, I contributed to developing enterprise mobile applications, building IoT-integrated systems, and collaborating with teams to deliver practical solutions. As an entry-level professional, I am eager to apply my technical skills, learn from experienced mentors, and contribute to projects that create real value while continuously growing in my career.


          </p>

        </div>
        <div className="grid md:grid-cols-2 gap-8 mt-20">

  <div className="bg-[#14131D] border border-pink-500/20 rounded-3xl p-8 hover:border-pink-500 transition">

    <h3 className="text-2xl font-semibold text-pink-400">
      Education
    </h3>

    <p className="mt-4 text-gray-300">
      Bachelor of Science in Computer Engineering
    </p>

    <p className="text-gray-500 mt-2">
      Rizal Technological University - Mandaluyong Campus
    </p>

  </div>

  <div className="bg-[#14131D] border border-pink-500/20 rounded-3xl p-8 hover:border-pink-500 transition">

    <h3 className="text-2xl font-semibold text-pink-400">
      Internship
    </h3>

    <p className="mt-4 text-gray-300">
      Software Development Intern
    </p>

    <p className="text-gray-500 mt-2">
      Third Generation Holdings Corporation - Kamuning
    </p>

  </div>

  <div className="bg-[#14131D] border border-pink-500/20 rounded-3xl p-8 hover:border-pink-500 transition">

    <h3 className="text-2xl font-semibold text-pink-400">
      Interests
    </h3>

    <p className="mt-4 text-gray-300">
      Software Development • Web Development •
      IT Support • Embedded Systems
    </p>

  </div>

  <div className="bg-[#14131D] border border-pink-500/20 rounded-3xl p-8 hover:border-pink-500 transition">

    <h3 className="text-2xl font-semibold text-pink-400">
      Career Goal
    </h3>

    <p className="mt-4 text-gray-300">
      To build a strong foundation as a Computer Engineer by developing reliable 
      software solutions, embracing continuous learning, and contributing to innovative projects that make a positive impact.

    </p>

  </div>

</div>
        
      </div>
    </section>
  );
}

export default About;