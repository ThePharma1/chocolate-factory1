import React from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} SWISSE CHOCOLATE — All rights reserved 🍫</p>

      <div className="social-icons">
        <a href="https://www.instagram.com/swissechocolate" target="_blank" rel="noopener noreferrer">
          <FaInstagram />
        </a>

        <a href="https://wa.me/96170815051" target="_blank" rel="noopener noreferrer">
          <FaWhatsapp />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
