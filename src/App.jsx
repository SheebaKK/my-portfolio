
import './App.css'

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Services from "./pages/Services"
import Contact from "./pages/Contact";
import Faq from "./components/Faq"

function App() {
  return (
    <>
    <Header />
    
      <main>
        <Home />
        <About />
        <Projects />
        <Services />
        <Contact />
        <Faq />
      </main>
      <Footer />
       <a
        href="https://wa.me/918949027735"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition"
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="white"
          viewBox="0 0 24 24"
          width="28"
          height="28"
        >
          <path d="M20.52 3.48A11.84 11.84 0 0012 0a11.84 11.84 0 00-8.52 3.48A11.84 11.84 0 000 12a11.68 11.68 0 001.7 6.08L0 24l5.92-1.68A11.68 11.68 0 0012 24a11.84 11.84 0 008.52-3.48A11.84 11.84 0 0024 12a11.84 11.84 0 00-3.48-8.52zM12 21.6a9.6 9.6 0 01-5.04-1.44l-.36-.24-3.52.96.96-3.36-.24-.36A9.52 9.52 0 012.4 12a9.6 9.6 0 0116.32-6.8A9.6 9.6 0 0121.6 12c0 5.28-4.32 9.6-9.6 9.6z" />
          <path d="M17.04 14.64l-2.64-.6a.8.8 0 00-.72.16l-.72.72a8.4 8.4 0 01-3.2-3.2l.72-.72a.8.8 0 00.16-.72l-.6-2.64a.8.8 0 00-.8-.64h-.64A2.4 2.4 0 007.2 9.6c0 3.76 3.04 6.8 6.8 6.8.96 0 1.84-.32 2.56-.88.24-.16.32-.48.24-.72a.8.8 0 00-.56-.56z" />
        </svg>
      </a>
    </>
  )
}

export default App
