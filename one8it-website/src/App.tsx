

import { useState, useEffect } from "react";
import { Menu, X, Home, Facebook, Twitter, Linkedin } from "lucide-react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState("home");
  const [slide, setSlide] = useState(0);

  const slides = [
    "/images/slide1.png", // uploaded reference image 1
    "/images/slide2.png", // uploaded reference image 2
    "/images/slide3.png"  // uploaded reference image 3
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const renderPage = () => {
    switch (page) {
      case "about":
        return (
          <div className="flex-1 p-10 text-white bg-gray-900 bg-[url('https://source.unsplash.com/1600x900/?technology,it')] bg-cover bg-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl shadow bg-gray-800 bg-opacity-80">
                <h2 className="text-xl font-bold mb-2">About the Company</h2>
                <p>One8IT is an IT staffing and solutions provider dedicated to connecting skilled professionals with innovative organizations. We focus on delivering tailored services to meet business needs.</p>
              </div>
              <div className="p-6 rounded-2xl shadow bg-gray-800 bg-opacity-80">
                <h2 className="text-xl font-bold mb-2">What We Can Help With</h2>
                <p>We specialize in IT staffing, application development, cloud transformation, and infrastructure support, ensuring clients achieve their technology goals.</p>
              </div>
              <div className="p-6 rounded-2xl shadow bg-gray-800 bg-opacity-80">
                <h2 className="text-xl font-bold mb-2">What We Achieved</h2>
                <p>Over the years, we have successfully placed hundreds of IT professionals and delivered enterprise-level projects across multiple industries.</p>
              </div>
            </div>
          </div>
        );
      case "contact":
        return (
          <div className="flex-1 flex justify-center items-center text-white bg-gray-900 bg-[url('https://source.unsplash.com/1600x900/?network,servers')] bg-cover bg-center">
            <form className="w-full max-w-lg p-8 bg-gray-800 bg-opacity-80 rounded-2xl shadow space-y-4">
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <p>Email: <a href="mailto:hr@one8it.com" className="text-blue-400">hr@one8it.com</a></p>
              <p>Phone: <a href="tel:+15712812741" className="text-blue-400">+1 571 281 2741</a></p>
              <input type="text" placeholder="Name" className="w-full p-3 border rounded bg-gray-700 text-white placeholder-gray-400" />
              <input type="tel" placeholder="Phone Number" className="w-full p-3 border rounded bg-gray-700 text-white placeholder-gray-400" />
              <input type="email" placeholder="Email ID" className="w-full p-3 border rounded bg-gray-700 text-white placeholder-gray-400" />
              <button type="button" className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700">
                Send Email
              </button>
            </form>
          </div>
        );
      default:
        return (
          <div className="flex-1 relative text-white bg-gray-900">
            <div className="absolute inset-0">
              <img src={slides[slide]} alt="slideshow" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full space-y-6">
              <h1 className="text-3xl font-bold bg-black bg-opacity-60 px-6 py-3 rounded">Welcome to One8IT</h1>
              <p className="max-w-2xl text-center bg-black bg-opacity-50 px-4 py-2 rounded">
                Empowering businesses with top-notch IT staffing, application development, and cloud solutions.
              </p>
              {/* Hero images row */}
              <div className="flex space-x-4 mt-4">
                <img src="/images/slide1.png" alt="Teamwork" className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover" />
                <img src="/images/slide2.png" alt="Consulting" className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover" />
                <img src="/images/slide3.png" alt="Mission" className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover" />
              </div>
              {/* Dots navigation */}
              <div className="flex space-x-2 mt-6">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setSlide(index)}
                    className={`w-3 h-3 rounded-full ${slide === index ? "bg-blue-500" : "bg-gray-400"}`}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900">
      {/* Header */}
      <header className="flex justify-between items-center p-4 bg-gray-950 text-white shadow">
        <button onClick={() => setPage("home")} className="flex items-center space-x-2">
          <Home />
        </button>
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Menu Dropdown */}
      {menuOpen && (
        <nav className="bg-gray-800 text-white flex flex-col items-center p-4 space-y-4">
          <button onClick={() => { setPage("home"); setMenuOpen(false); }}>Home</button>
          <button onClick={() => { setPage("about"); setMenuOpen(false); }}>About</button>
          <button onClick={() => { setPage("contact"); setMenuOpen(false); }}>Contact Us</button>
        </nav>
      )}

      {/* Body */}
      <main className="flex-1">{renderPage()}</main>

      {/* Footer */}
      <footer className="bg-gray-950 text-white p-4 flex justify-center space-x-6">
        <a href="#" className="hover:text-blue-400"><Facebook /></a>
        <a href="#" className="hover:text-blue-400"><Twitter /></a>
        <a href="#" className="hover:text-blue-400"><Linkedin /></a>
      </footer>
    </div>
  );
}
