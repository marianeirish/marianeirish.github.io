import profile from "../assets/images/profile.png";

function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0B0A12] text-white flex items-center overflow-hidden">

        {/* Background Glow 1 */}
<div className="absolute top-20 left-20 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>

{/* Background Glow 2 */}
<div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-8 w-full">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div>

            <h1 className="text-6xl font-bold mt-8">
              Hi, I'm
            </h1>

            <h2 className="text-7xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mt-2">
              Mariane Irish De La Cruz
            </h2>

            <p className="text-2xl text-gray-300 mt-6">
              Computer Engineering Graduate
            </p>

            

            <div className="flex gap-5 mt-10">
              <span className="inline-block px-4 py-2 rounded-full bg-pink-500/20 text-pink-400 border border-pink-500/30">
              👋 Available for Work
            </span>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex justify-center">

            <div className="relative">

              <div className="absolute inset-0 bg-pink-500 blur-3xl opacity-30 rounded-full"></div>

              <img
                src={profile}
                alt="Ivolisse"
                className="relative w-70 rounded-xl border-0 border-pink-500 shadow-2xl"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;