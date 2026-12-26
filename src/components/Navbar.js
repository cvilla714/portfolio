import React, { useState } from "react";
//React fontawesome imports
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-scroll";

const sections = [
  { to: "home", label: "Home" },
  { to: "about", label: "about me", offset: -110 },
  { to: "experience", label: "experience", offset: -96 },
  { to: "portfolio", label: "portfolio", offset: -110 },
  { to: "contact", label: "contact me", offset: -110 },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-dark fixed-top">
      <div className="container">
        <a className="navbar-brand text-white logo" href="#home">
          Cosmel Villalobos
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
          aria-controls="navbarSupportedContent"
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          <FontAwesomeIcon icon={faBars} style={{ color: "#fff" }} />
        </button>

        <div className={`collapse navbar-collapse ${open ? "show" : ""}`} id="navbarSupportedContent">
          <ul className="navbar-nav ml-auto">
            {sections.map(({ to, label, offset }) => (
              <li key={to} className="nav-item">
                <Link smooth={true} to={to} offset={offset} className="nav-link" href={`#${to}`} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
