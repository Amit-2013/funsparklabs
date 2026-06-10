export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-2xl font-bold">FunSparkLabs</h1>

        <div className="flex gap-6">
          <a href="#">Home</a>
          <a href="#">Projects</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center h-[80vh] px-6">
        <h1 className="text-6xl md:text-8xl font-bold mb-6">
          Building AI
          <br />
          That Sparks The Future
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mb-8">
          AI Projects, Automation, Innovation and Future Technology.
        </p>

        <button className="bg-white text-black px-8 py-4 rounded-full font-semibold">
          Explore Projects
        </button>
      </section>
    </main>
  );
}