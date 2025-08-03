import React, { useState } from 'react'; // Import useState for the mobile menu
import { Camera, Mail, User, Image, Phone } from 'lucide-react';

// Main App component for the photography portfolio
const App: React.FC = () => { // Added React.FC type for the functional component
  // State to manage the visibility of the mobile menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false); // Explicitly typed boolean

  // Function to toggle the mobile menu state
  const toggleMobileMenu = (): void => { // Explicitly typed void return
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm py-4 px-6 md:px-12 sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <a href="#" className="flex items-center space-x-2 text-xl font-bold text-gray-900">
            <Camera className="text-indigo-600" size={28} />
            <span>YourName Photography</span>
          </a>
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-600 hover:text-indigo-600 transition-colors duration-200">Home</a>
            <a href="#portfolio" className="text-gray-600 hover:text-indigo-600 transition-colors duration-200">Portfolio</a>
            <a href="#about" className="text-gray-600 hover:text-indigo-600 transition-colors duration-200">About</a>
            <a href="#contact" className="text-gray-600 hover:text-indigo-600 transition-colors duration-200">Contact</a>
          </div>
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600 hover:text-indigo-600 focus:outline-none"
            onClick={toggleMobileMenu} // Attach the toggle function
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Conditionally rendered based on isMobileMenuOpen state */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 animate-fade-in">
          <button
            className="absolute top-6 right-6 text-gray-600 hover:text-indigo-600 focus:outline-none"
            onClick={toggleMobileMenu} // Close button for mobile menu
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
          <a href="#home" onClick={toggleMobileMenu} className="text-2xl text-gray-800 hover:text-indigo-600 transition-colors duration-200">Home</a>
          <a href="#portfolio" onClick={toggleMobileMenu} className="text-2xl text-gray-800 hover:text-indigo-600 transition-colors duration-200">Portfolio</a>
          <a href="#about" onClick={toggleMobileMenu} className="text-2xl text-gray-800 hover:text-indigo-600 transition-colors duration-200">About</a>
          <a href="#contact" onClick={toggleMobileMenu} className="text-2xl text-gray-800 hover:text-indigo-600 transition-colors duration-200">Contact</a>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center text-white bg-cover bg-center"
        style={{ backgroundImage: "url('https://placehold.co/1920x1080/000000/FFFFFF?text=Stunning+Photography')" }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative text-center p-6 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-up">
            Capturing Moments, Creating Memories
          </h1>
          <p className="text-lg md:text-xl mb-8 animate-fade-in-up delay-200">
            Specializing in landscape, portrait, and event photography.
          </p>
          <a href="#portfolio" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 animate-fade-in-up delay-400">
            View My Work
          </a>
        </div>
      </section>

      {/* Portfolio/Gallery Section */}
      <section id="portfolio" className="py-16 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">My Portfolio</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Gallery Item 1 */}
            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img src="https://placehold.co/600x400/FF5733/FFFFFF?text=Landscape+1" alt="Landscape Photography" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-75 transition-opacity duration-300 flex items-end p-4">
                <h3 className="text-white text-xl font-semibold">Majestic Landscapes</h3>
              </div>
            </div>
            {/* Gallery Item 2 */}
            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img src="https://placehold.co/600x400/33FF57/FFFFFF?text=Portrait+1" alt="Portrait Photography" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-75 transition-opacity duration-300 flex items-end p-4">
                <h3 className="text-white text-xl font-semibold">Captivating Portraits</h3>
              </div>
            </div>
            {/* Gallery Item 3 */}
            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img src="https://placehold.co/600x400/3357FF/FFFFFF?text=Event+1" alt="Event Photography" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-75 transition-opacity duration-300 flex items-end p-4">
                <h3 className="text-white text-xl font-semibold">Vibrant Events</h3>
              </div>
            </div>
            {/* Gallery Item 4 */}
            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img src="https://placehold.co/600x400/FF33A1/FFFFFF?text=Wildlife+1" alt="Wildlife Photography" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-75 transition-opacity duration-300 flex items-end p-4">
                <h3 className="text-white text-xl font-semibold">Wild Encounters</h3>
              </div>
            </div>
            {/* Gallery Item 5 */}
            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img src="https://placehold.co/600x400/A1FF33/FFFFFF?text=Abstract+1" alt="Abstract Photography" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-75 transition-opacity duration-300 flex items-end p-4">
                <h3 className="text-white text-xl font-semibold">Abstract Visions</h3>
              </div>
            </div>
            {/* Gallery Item 6 */}
            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img src="https://placehold.co/600x400/33A1FF/FFFFFF?text=Street+1" alt="Street Photography" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-75 transition-opacity duration-300 flex items-end p-4">
                <h3 className="text-white text-xl font-semibold">Urban Stories</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gray-100">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img src="https://placehold.co/500x500/808080/FFFFFF?text=Your+Photo" alt="Your Photo" className="w-full h-auto rounded-lg shadow-xl" />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">About Me</h2>
            <p className="text-lg leading-relaxed mb-4 text-gray-700">
              Hi, I'm [Your Name], a passionate photographer with a keen eye for detail and a love for storytelling through images.
              I believe every moment has a unique beauty waiting to be captured.
            </p>
            <p className="text-lg leading-relaxed text-gray-700">
              My journey in photography began [mention when/how you started], and since then, I've dedicated myself to
              mastering the art of light, composition, and emotion. I specialize in [mention your specialties, e.g., weddings,
              nature, portraits] and am always excited to take on new creative challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">Get in Touch</h2>
          <div className="max-w-xl mx-auto bg-gray-50 p-8 rounded-lg shadow-lg">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  <User className="inline-block mr-2" size={16} /> Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  <Mail className="inline-block mr-2" size={16} /> Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  <Phone className="inline-block mr-2" size={16} /> Phone (Optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="e.g., +1 (123) 456-7890"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  <Image className="inline-block mr-2" size={16} /> Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Tell me about your project or inquiry..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-md shadow-md transition-colors duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <p className="text-sm mb-4">
            &copy; {new Date().getFullYear()} YourName Photography. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6">
            {/* Social Media Links - Replace with your actual links */}
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12.315 2.417a.75.75 0 01.07.867 12.083 12.083 0 00-2.924 7.818.75.75 0 01-1.492.035 10.583 10.583 0 012.302-6.526 1.5 1.5 0 012.044-.224zM16.148 7.37a.75.75 0 01.056.883 10.082 10.082 0 001.35 4.34.75.75 0 01-1.39.516 8.582 8.582 0 01-1.15-3.694 1.5 1.5 0 01.224-2.045zM19.062 10.33a.75.75 0 01.04.896 8.082 8.082 0 00.916 3.784.75.75 0 01-1.398.508 6.582 6.582 0 01-.74-3.076 1.5 1.5 0 01.182-2.072zM21.029 13.28a.75.75 0 01.026.896 6.082 6.082 0 00.65 2.72.75.75 0 01-1.405.508 4.582 4.582 0 01-.49-2.045 1.5 1.5 0 01.166-2.094zM22.95 16.23a.75.75 0 01.018.896 4.082 4.082 0 00.416 1.81.75.75 0 01-1.41.49 2.582 2.582 0 01-.266-1.185 1.5 1.5 0 01.16-2.106zM1.05 16.23a.75.75 0 01-.018.896 4.082 4.082 0 00-.416 1.81.75.75 0 011.41.49 2.582 2.582 0 01.266-1.185 1.5 1.5 0 01-.16-2.106zM2.971 13.28a.75.75 0 01-.026.896 6.082 6.082 0 00-.65 2.72.75.75 0 011.405.508 4.582 4.582 0 01.49-2.045 1.5 1.5 0 01-.166-2.094zM4.938 10.33a.75.75 0 01-.04.896 8.082 8.082 0 00-.916 3.784.75.75 0 011.398.508 6.582 6.582 0 01.74-3.076 1.5 1.5 0 01-.182-2.072zM7.852 7.37a.75.75 0 01-.056.883 10.082 10.082 0 00-1.35 4.34.75.75 0 011.39.516 8.582 8.582 0 011.15-3.694 1.5 1.5 0 01-.224-2.045zM11.685 2.417a.75.75 0 01-.07.867 12.083 12.083 0 002.924 7.818.75.75 0 011.492.035 10.583 10.583 0 01-2.302-6.526 1.5 1.5 0 01-2.044-.224z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.163 6.837 9.513.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.455-1.157-1.11-1.465-1.11-1.465-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.529 2.341 1.087 2.91.829.091-.645.356-1.087.653-1.337-2.22-.253-4.555-1.115-4.555-4.949 0-1.092.39-1.983 1.029-2.675-.103-.253-.446-1.268.098-2.645 0 0 .84-.268 2.75 1.022A9.607 9.607 0 0112 6.878c.85.004 1.7.115 2.5.324 1.909-1.29 2.747-1.022 2.747-1.022.546 1.377.203 2.392.098 2.645.64.692 1.029 1.583 1.029 2.675 0 3.841-2.339 4.681-4.566 4.935.359.307.678.915.678 1.846 0 1.33-.012 2.41-.012 2.72 0 .268.18.579.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Basic animation styles for demonstration */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }
      `}</style>
    </div>
  );
};

export default App;
