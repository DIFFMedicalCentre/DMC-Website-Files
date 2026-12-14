import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import { medicalServiceLinks } from "../data/medicalServices";

const NavbarHome = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileAboutOpen(false);
    setIsMobileServicesOpen(false);
  };

  return (
    <nav className="sticky top-0 z-[1000] w-full bg-white shadow-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* =========================
            LOGO
        ========================== */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex shrink-0 items-center"
        >
          <img
            src="/logo.png"
            alt="DIFF Medical Centre"
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* =========================
            DESKTOP NAVIGATION
        ========================== */}
        <div className="hidden items-center gap-1 lg:flex">

          {/* HOME */}
          <Link
            to="/"
            className="
              rounded-md
              px-4
              py-3
              text-base
              font-normal
              text-gray-700
              transition-all
              duration-200
              hover:bg-cyan-50
              hover:text-cyan-700
            "
          >
            Home
          </Link>

          {/* =========================
              ABOUT US - HOVER DROPDOWN
          ========================== */}
          <div className="group relative">

            <button
              type="button"
              className="
                flex
                items-center
                gap-2
                rounded-md
                px-4
                py-3
                text-base
                font-semibold
                text-gray-700
                transition-all
                duration-200
                hover:bg-cyan-50
                hover:text-cyan-700
              "
            >
              About Us

              <FaChevronDown
                className="
                  text-[10px]
                  transition-transform
                  duration-200
                  group-hover:rotate-180
                "
              />
            </button>

            {/* ABOUT DROPDOWN */}
            <div
              className="
                invisible
                absolute
                left-0
                top-full
                z-[1100]
                mt-1
                w-64
                translate-y-2
                overflow-hidden
                rounded-lg
                border
                border-gray-100
                bg-white
                opacity-0
                shadow-xl
                transition-all
                duration-200
                group-hover:visible
                group-hover:translate-y-0
                group-hover:opacity-100
              "
            >
              <Link
                to="/about"
                className="
                  block
                  border-b
                  border-gray-100
                  px-5
                  py-3
                  text-sm
                  text-gray-700
                  transition-colors
                  duration-200
                  hover:bg-cyan-50
                  hover:text-cyan-700
                "
              >
                About DIFF
              </Link>

              <Link
                to="/whyus"
                className="
                  block
                  border-b
                  border-gray-100
                  px-5
                  py-3
                  text-sm
                  text-gray-700
                  transition-colors
                  duration-200
                  hover:bg-cyan-50
                  hover:text-cyan-700
                "
              >
                Why Us
              </Link>

              <Link
                to="/testimonials"
                className="
                  block
                  px-5
                  py-3
                  text-sm
                  text-gray-700
                  transition-colors
                  duration-200
                  hover:bg-cyan-50
                  hover:text-cyan-700
                "
              >
                Testimonials
              </Link>
            </div>
          </div>

          {/* =========================
              SERVICES - HOVER DROPDOWN
          ========================== */}
          <div className="group relative">

            <button
              type="button"
              className="
                flex
                items-center
                gap-2
                rounded-md
                px-4
                py-3
                text-base
                font-semibold
                text-gray-700
                transition-all
                duration-200
                hover:bg-cyan-50
                hover:text-cyan-700
              "
            >
              Services

              <FaChevronDown
                className="
                  text-[10px]
                  transition-transform
                  duration-200
                  group-hover:rotate-180
                "
              />
            </button>

            {/* SERVICES DROPDOWN */}
            <div
              className="
                invisible
                absolute
                left-1/2
                top-full
                z-[1100]
                mt-1
                w-[min(650px,calc(100vw-32px))]
                -translate-x-1/2
                translate-y-2
                max-h-[calc(100dvh-120px)]
                overflow-y-auto
                rounded-lg
                border
                border-gray-100
                bg-white
                opacity-0
                shadow-2xl
                transition-all
                duration-200
                group-hover:visible
                group-hover:translate-y-0
                group-hover:opacity-100
                group-focus-within:visible
                group-focus-within:translate-y-0
                group-focus-within:opacity-100
              "
            >
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {medicalServiceLinks.map((service) => (
                  <Link key={service.title} to={service.url} className="block border-b border-gray-100 px-5 py-3 text-sm text-gray-700 transition-colors hover:bg-cyan-50 hover:text-cyan-700 sm:odd:border-r">
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* CONSULTANTS */}
          <Link
            to="/consultants"
            className="
              rounded-md
              px-4
              py-3
              text-base
              font-normal
              text-gray-700
              transition-all
              duration-200
              hover:bg-cyan-50
              hover:text-cyan-700
            "
          >
            Consultants
          </Link>

          {/* CONTACT US */}
          <Link
            to="/contact"
            className="
              rounded-md
              px-4
              py-3
              text-base
              font-normal
              text-gray-700
              transition-all
              duration-200
              hover:bg-cyan-50
              hover:text-cyan-700
            "
          >
            Contact Us
          </Link>

          
        </div>

        {/* =========================
            MOBILE MENU BUTTON
        ========================== */}
        <button
          type="button"
          onClick={() =>
            setIsMobileMenuOpen((prev) => !prev)
          }
          className="
            rounded-md
            p-2
            text-2xl
            text-gray-700
            transition-colors
            duration-200
            hover:bg-cyan-50
            hover:text-cyan-700
            lg:hidden
          "
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* =========================
          MOBILE NAVIGATION
      ========================== */}
      {isMobileMenuOpen && (
        <div
          className="
            max-h-[calc(100vh-80px)]
            overflow-y-auto
            border-t
            border-gray-100
            bg-white
            shadow-lg
            lg:hidden
          "
        >
          <div className="mx-auto w-full max-w-7xl px-4 py-3 sm:px-6">

            {/* HOME */}
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="
                block
                rounded-md
                px-4
                py-3
                text-base
                font-semibold
                text-gray-700
                transition-colors
                duration-200
                hover:bg-cyan-50
                hover:text-cyan-700
              "
            >
              Home
            </Link>

            {/* =========================
                MOBILE ABOUT
            ========================== */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setIsMobileAboutOpen((prev) => !prev)
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  rounded-md
                  px-4
                  py-3
                  text-left
                  text-base
                  font-semibold
                  text-gray-700
                  transition-colors
                  duration-200
                  hover:bg-cyan-50
                  hover:text-cyan-700
                "
              >
                <span>About Us</span>

                <FaChevronDown
                  className={`text-[10px] transition-transform duration-200 ${
                    isMobileAboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isMobileAboutOpen && (
                <div className="ml-4 border-l-2 border-cyan-100 pl-2">

                  <Link
                    to="/about"
                    onClick={closeMobileMenu}
                    className="
                      block
                      rounded-md
                      px-4
                      py-3
                      text-sm
                      text-gray-600
                      hover:bg-cyan-50
                      hover:text-cyan-700
                    "
                  >
                    About DIFF
                  </Link>

                  <Link
                    to="/whyus"
                    onClick={closeMobileMenu}
                    className="
                      block
                      rounded-md
                      px-4
                      py-3
                      text-sm
                      text-gray-600
                      hover:bg-cyan-50
                      hover:text-cyan-700
                    "
                  >
                    Why Us
                  </Link>

                  <Link
                    to="/testimonials"
                    onClick={closeMobileMenu}
                    className="
                      block
                      rounded-md
                      px-4
                      py-3
                      text-sm
                      text-gray-600
                      hover:bg-cyan-50
                      hover:text-cyan-700
                    "
                  >
                    Testimonials
                  </Link>

                </div>
              )}
            </div>

            {/* =========================
                MOBILE SERVICES
            ========================== */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setIsMobileServicesOpen((prev) => !prev)
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  rounded-md
                  px-4
                  py-3
                  text-left
                  text-base
                  font-semibold
                  text-gray-700
                  transition-colors
                  duration-200
                  hover:bg-cyan-50
                  hover:text-cyan-700
                "
              >
                <span>Services</span>

                <FaChevronDown
                  className={`text-[10px] transition-transform duration-200 ${
                    isMobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isMobileServicesOpen && (
                <div className="ml-4 border-l-2 border-cyan-100 pl-2">
                  {medicalServiceLinks.map((service) => (
                    <Link key={service.title} to={service.url} onClick={closeMobileMenu} className="block rounded-md px-4 py-3 text-sm text-gray-600 hover:bg-cyan-50 hover:text-cyan-700">
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* CONSULTANTS */}
            <Link
              to="/consultants"
              onClick={closeMobileMenu}
              className="
                block
                rounded-md
                px-4
                py-3
                text-base
                font-semibold
                text-gray-700
                transition-colors
                duration-200
                hover:bg-cyan-50
                hover:text-cyan-700
              "
            >
              Consultants
            </Link>

            {/* CONTACT US */}
            <Link
              to="/contact"
              onClick={closeMobileMenu}
              className="
                block
                rounded-md
                px-4
                py-3
                text-base
                font-semibold
                text-gray-700
                transition-colors
                duration-200
                hover:bg-cyan-50
                hover:text-cyan-700
              "
            >
              Contact Us
            </Link>

            

          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarHome;