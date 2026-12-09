import React from "react";
import {
  faLinkedinIn,
  faGithub,
  faTelegramPlane,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

// Single source of truth for social links. `faClass` is the Font Awesome 4.7
// CSS class used in the header and contact section; `icon` is the Font
// Awesome 5 SVG icon used in the footer.
const SOCIALS = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/c4chakri/",
    faClass: "fa fa-linkedin-square",
    icon: faLinkedinIn,
  },
  {
    label: "GitHub",
    url: "https://github.com/chakri-chax/",
    faClass: "fa fa-github",
    icon: faGithub,
  },
  {
    label: "Telegram",
    url: "https://t.me/c4Chackri",
    faClass: "fa fa-telegram",
    icon: faTelegramPlane,
  },
  {
    label: "X (Twitter)",
    url: "https://twitter.com/chax_chakri",
    faClass: "fa fa-twitter",
    icon: faTwitter,
  },
  {
    label: "YouTube",
    url: "https://youtube.com/playlist?list=PLUpNhYgCNWZA",
    faClass: "fa fa-youtube-square",
    icon: faYoutube,
  },
];

export function SocialIconLinks() {
  return SOCIALS.map((social) => (
    <a
      key={social.label}
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={social.label}
    >
      <i className={social.faClass} />
    </a>
  ));
}

export default SOCIALS;
