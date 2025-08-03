import { useState } from "react";

function Faq() {
  const faqs = [
    {
      question: "Are you available for freelance work?",
      answer: "Yes! I'm open to freelance projects, especially in React, web design, and bug fixing.",
    },
    {
      question: "What technologies do you specialize in?",
      answer: "React.js, JavaScript, Tailwind CSS, Java, Python, and AWS tools like Lambda and Pinpoint.",
    },
    {
      question: "Can you build mobile apps too?",
      answer: "Yes, I can create simple Android apps using Java and Android Studio.",
    },
    {
      question: "Are you open to internships or remote work?",
      answer: "Absolutely! I'm open to internships, remote jobs, and part-time opportunities.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="faq" className="bg-white dark:bg-gray-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-gray-800 dark:text-white mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="border border-gray-300 dark:border-gray-700 rounded-md"
            >
              <button
                onClick={() =>
                  setActiveIndex(index === activeIndex ? null : index)
                }
                className="w-full text-left p-4 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {item.question}
              </button>
              {activeIndex === index && (
                <div className="p-4 text-gray-600 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
