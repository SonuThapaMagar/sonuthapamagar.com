import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaFileDownload, FaTimes } from "react-icons/fa";
import { CiMenuFries } from "react-icons/ci";
import { navItems } from "@/constants/navItems.constant";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu whenever the URL changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Add background styling after scrolling.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Scroll to a homepage section after navigation.
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    const sectionId = location.hash.slice(1);

    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [location.pathname, location.hash]);

  const linkStyles =
    "relative py-2 text-sm font-medium text-gray-300 transition-colors duration-200 hover:text-cyan-400";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-[#0b0e14]/90 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "border-transparent bg-[#0b0e14]/60 backdrop-blur-md"
      }`}
    >
      <nav
        className="container flex h-20 items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/#home"
          className="text-2xl font-bold tracking-tight text-white transition hover:text-cyan-400"
          aria-label="Sonu Thapa Magar - Home"
        >
          <span className="text-cyan-400">m.</span>Sonu
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`${linkStyles} ${
                location.pathname === item.path ? "text-cyan-400" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Resume CTA */}
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:border-cyan-400/60 hover:bg-cyan-400/20"
          >
            <FaFileDownload size={16} />
            Resume
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2.5 text-gray-200 transition hover:bg-white/10 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <FaTimes size={20} /> : <CiMenuFries size={24} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`grid overflow-hidden transition-all duration-300 lg:hidden ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="min-h-0">
          <div className="border-t border-white/10 bg-[#0b0e14]/95 px-5 py-5 backdrop-blur-xl sm:px-8">
            <div className="container flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                    location.pathname === item.path
                      ? "bg-cyan-400/10 text-cyan-400"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <a
                href="/resume.pdf"
                download
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-3 text-sm font-semibold text-[#0b0e14] transition hover:bg-cyan-300"
              >
                <FaFileDownload size={16} />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
