import React from "react";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";
const Footer = () => {
  return (
    <div className="footer">
      <div className="container">
        <div className=" aling-items-center">
          <div className="d-flex justify-content-center">
            <a href="https://github.com/cvilla714" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="link">
              {" "}
              <FaGithub className="media" />
            </a>
            <a href="https://twitter.com/kckeyti" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="link">
              {" "}
              <FaTwitter className="media" />
            </a>
            <a href="https://www.linkedin.com/in/cosvilla/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="link">
              {" "}
              <FaLinkedin className="media" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
