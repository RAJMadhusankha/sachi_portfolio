// src/components/SocialIcons.jsx
import React from "react";

const SocialIcons = () => {
  return (
    <div className="social-bar">
      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/your-linkedin"
        target="_blank"
        rel="noopener noreferrer"
        className="social-icon"
      >
        <i className="ri-linkedin-fill"></i>
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/94XXXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        className="social-icon"
      >
        <i className="ri-whatsapp-fill"></i>
      </a>

      {/* Email */}
      <a href="mailto:your-email@gmail.com" className="social-icon">
        <i className="ri-mail-fill"></i>
      </a>

      {/* Instagram */}
      <a
        href="https://instagram.com/your-handle"
        target="_blank"
        rel="noopener noreferrer"
        className="social-icon"
      >
        <i className="ri-instagram-fill"></i>
      </a>
    </div>
  );
};

export default SocialIcons;
