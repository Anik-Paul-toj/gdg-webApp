import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import Logo from "/images/Header_Logo.svg";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false); // Close menu when location changes
  }, [location]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar relative bg-white p-4 flex justify-between items-center w-full shadow-md px-[5vw] font-GSD_Regular z-50">
      {/* Logo Section */}
      <div className="flex items-center">
        <button onClick={() => navigate("/")}>
          <img src={Logo} alt="GDG logo" className="h-8 mr-2" />
        </button>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-8 text-lg">
        <button
          className="nav-links text-gray-800 relative"
          onClick={() => navigate("/")}
        >
          Home
        </button>
        <button
          className="nav-links text-gray-800 relative"
          onClick={() => navigate("/events")}
        >
          Events
        </button>
        <button
          className="text-gray-800 nav-links relative"
          onClick={() => navigate("/team")}
        >
          Team
        </button>
        {/* <button
          className="text-gray-800 nav-links relative"
          onClick={() => navigate("/articles")}
        >
          Articles
        </button> */}
        <button
          className="text-gray-800 nav-links relative"
          onClick={() => navigate("/contact")}
        >
          Contact Us
        </button>
        
        {/* Login/Signup Buttons */}
        <div className="flex space-x-3 ml-4">
          <button
            className="px-4 py-2 text-gray-800 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            onClick={() => console.log("Login clicked")}
          >
            Login
          </button>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            onClick={() => console.log("Signup clicked")}
          >
            Signup
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Icon */}
      <div className="md:hidden">
        <button onClick={toggleMenu}>
          {menuOpen ? (
            <AiOutlineClose className="w-6 h-6 text-gray-800" />
          ) : (
            <AiOutlineMenu className="w-6 h-6 text-gray-800" />
          )}
        </button>
      </div>

      {/* Fullscreen Overlay Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-full bg-opacity-70 backdrop-blur-lg text-white flex flex-col items-center justify-center transition-all duration-700 ease-in-out transform ${
          menuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        } z-50`}
        style={{
          background: "rgba(66, 133, 244, 0.55)", // Glassmorphic background
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Close Button Inside the Overlay */}
        <button
          className="absolute top-6 right-8 text-white text-3xl"
          onClick={toggleMenu}
        >
          <AiOutlineClose className="w-8 h-8" />
        </button>

        {/* Menu Links */}
        <button
          className="text-white text-3xl mb-6 transition relative"
          onClick={() => {
            navigate("/");
            toggleMenu();
          }}
        >
          Home
        </button>
        <button
          className="text-white text-3xl mb-6 transition relative"
          onClick={() => {
            navigate("/events");
            toggleMenu();
          }}
        >
          Events
        </button>
        <button
          className="text-white text-3xl mb-6 transition relative"
          onClick={() => {
            navigate("/team");
            toggleMenu();
          }}
        >
          Team
        </button>
        {/* <button
          className="text-white text-3xl mb-6 transition relative"
          onClick={() => {
            navigate("/articles");
            toggleMenu();
          }}
        >
          Articles
        </button> */}
        <button
          className="text-white text-3xl transition relative"
          onClick={() => {
            navigate("/contact");
            toggleMenu();
          }}
        >
          Contact Us
        </button>
        
        {/* Mobile Login/Signup Buttons */}
        <div className="flex flex-col space-y-4 mt-8">
          <button
            className="px-6 py-3 text-white border border-white rounded-md hover:bg-white hover:text-gray-800 transition-colors text-xl"
            onClick={() => {
              console.log("Login clicked");
              toggleMenu();
            }}
          >
            Login
          </button>
          <button
            className="px-6 py-3 bg-white text-gray-800 rounded-md hover:bg-gray-100 transition-colors text-xl"
            onClick={() => {
              console.log("Signup clicked");
              toggleMenu();
            }}
          >
            Signup
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
