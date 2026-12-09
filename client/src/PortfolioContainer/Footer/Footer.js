import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLinkedinIn,
  faGithub,
  faTelegramPlane,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import "./Footer.css";

const SOCIALS = [
  { icon: faLinkedinIn, link: "https://www.linkedin.com/in/c4chakri/", label: "LinkedIn" },
  { icon: faGithub, link: "https://github.com/chakri-chax/", label: "GitHub" },
  { icon: faTelegramPlane, link: "https://t.me/c4Chackri", label: "Telegram" },
  { icon: faTwitter, link: "https://twitter.com/chax_chakri", label: "X (Twitter)" },
  { icon: faYoutube, link: "https://youtube.com/playlist?list=PLUpNhYgCNWZA", label: "YouTube" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <div className="main-footer-container">
      <div className="main-footer-content">
        <div className="main-footer-message">
          <span>All rights reserved &copy; {year} c4chakri </span>
        </div>
        <div className="main-footer-socials">
          {SOCIALS.map((social, index) => (
            <a
              rel="noopener noreferrer"
              key={index}
              href={social.link}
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
