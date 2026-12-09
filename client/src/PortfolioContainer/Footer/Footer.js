import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SOCIALS from "../../utilities/socials";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <div className="main-footer-container">
      <div className="main-footer-content">
        <div className="main-footer-message">
          <span>All rights reserved &copy; {year} c4chakri </span>
        </div>
        <div className="main-footer-socials">
          {SOCIALS.map((social) => (
            <a
              rel="noopener noreferrer"
              key={social.label}
              href={social.url}
              target="_blank"
              aria-label={social.label}
            >
              <FontAwesomeIcon className="social-icon" icon={social.icon} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
