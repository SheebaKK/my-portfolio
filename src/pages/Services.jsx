function Services() {
  const services = [
    {
      title: "Web Design & Development",
      description:
        "I build modern, responsive websites using React, HTML, CSS, Tailwind, and JavaScript. Ideal for personal, portfolio, or small business websites.",
      icon: "🌐",
    },
    {
      title: "Bug Fixing & Code Cleanup",
      description:
        "Have a broken or messy website? I can fix layout issues, clean up CSS/JS code, and improve performance.",
      icon: "🛠️",
    },
    {
      title: "Android App Development",
      description:
        "Basic Android apps using Java and Android Studio – great for mini projects, tools, or timetable/schedule-based apps.",
      icon: "📱",
    },
    {
      title: "Resume & Portfolio Building",
      description:
        "I help students and freshers build clean resumes and personal websites that stand out — just like this one!",
      icon: "📄",
    },
  ];

  return (
    <section id="services" className="bg-white dark:bg-gray-900 py-12 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-10 text-gray-800 dark:text-white">My Services</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="text-4xl mb-3">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-blue-600 dark:text-blue-400">
                {service.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-12">
  <a
    href="https://wa.me/918949027735" // Replace with your actual number
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block bg-green-600 text-white text-lg font-medium py-3 px-6 rounded-lg hover:bg-green-700 transition"
  >
    💬 Hire Me on WhatsApp
  </a>
</div>
    </section>
  );
}

export default Services;
