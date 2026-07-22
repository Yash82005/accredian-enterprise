import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    "Home",
    "Stats",
    "Clients",
    "Accredian Edge",
    "CAT",
    "How It Works",
    "FAQs",
    "Testimonials",
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <img
        src="/logo.png"
        alt="Accredian"
        className="h-10 cursor-pointer"
        />

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-gray-700 hover:text-blue-600 transition"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <button className="hidden lg:block bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:bg-blue-700 hover:scale-105 hover:shadow-xl transition-all duration-300">
          Enquire Now
        </button>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="block px-6 py-4 border-b hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}

          <div className="p-4">
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg">
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}