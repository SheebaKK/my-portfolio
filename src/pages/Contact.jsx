function Contact() {
  return (
<section
  id="contact"
  className="bg-gradient-to-br from-green-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 py-12 px-4"
>
      <h2 className="text-3xl font-semibold text-gray-800 dark:text-white mb-4">Contact Me</h2>
      <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto mb-8 text-lg">
        Feel free to reach out for opportunities, collaboration, or just a friendly chat. I'm open to freelance, internships, and full-time roles.
      </p>

      <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300">
        <p>
  📧 <strong>Email:</strong>{" "}
  <a
    href="mailto:sheebakausar121@gmail.com"
    className="text-blue-600 hover:underline"
  >
    sheebakausar121@gmail.com
  </a>
</p>

        <p>💼 <strong>GitHub:</strong> <a href="https://github.com/sheebakausar" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">github.com/sheebakausar</a></p>
        <p>📍 <strong>Location:</strong> Bangalore, India</p>
        {/* Optional phone line */}
        {/* <p>📞 <strong>Phone:</strong> +91-XXXXXXXXXX</p> */}
      </div>

      {/* Resume Button */}
      <div className="mt-8">
        <a
          href="/SheebaKausar-True.pdf"
          download
          className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition"
        >
          📄 Download Resume
        </a>
      </div>
    </section>
  );
}

export default Contact;
