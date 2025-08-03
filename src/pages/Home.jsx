function Home() {
  return (
    <section
      id="home"
      className="bg-cover bg-center h-screen flex items-center justify-center text-white"
      style={{
        backgroundImage: "url('/tree.jpg')",
      }}
    >
      <div className="bg-opacity-50 p-8 rounded-lg text-center">
        <h1 className="text-5xl font-bold mb-4">Hi, I'm Sheeba 👩‍💻</h1>
        <p className="text-xl max-w-xl mx-auto">
          A passionate web developer skilled in React, JavaScript, and building modern UI experiences.
        </p>
      </div>
    </section>
  );
}

export default Home;
