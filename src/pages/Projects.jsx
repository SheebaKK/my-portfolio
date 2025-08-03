function Projects() {
  const projectList = [
     {
      title: "Konfhub (Internship)",
      description: "Migrated Python2 to Python3, automated SMS/calls, enhanced AWS app.",
      tech: "AWS (Lambda, S3, RDS, Pinpoint), Python",
    },
    {
      title: "Weather App",
      description: "Real-time weather data using OpenWeatherMap API.",
      tech: "HTML, CSS, JavaScript, API",
    },
    {
      title: "Time Table App",
      description: "Android app to create and view weekly class schedules.",
      tech: "Android Studio, Java",
    },
    {
      title: "Matrimonial Website",
      description: "Registration, profile matching, and search feature.",
      tech: "ASP.NET, SQL Server",
    },
    {
      title: "Image Processing App",
      description: "Applied filters and transformations on uploaded images.",
      tech: "Python, OpenCV",
    },
    {
      title: "Age Estimation App",
      description: "Estimates age from uploaded photo using deep learning.",
      tech: "TensorFlow, Python",
    },
   
  ];

  return (
    <section id="projects" className="bg-gray-100 text-center py-12 px-4">
      <h2 className="text-3xl font-semibold mb-8">My Projects</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projectList.map((project, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-left hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-600">{project.title}</h3>
            <p className="mt-2 text-gray-700">{project.description}</p>
            <p className="mt-2 text-sm text-gray-500">🔧 {project.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
