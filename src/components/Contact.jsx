// src/components/Contact.jsx
import React, { useState } from "react";
import SocialIcons from "./SocialIcons.jsx";

const Contact = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! I will get back to you soon.");
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="contact-section">
      
      {/* ❌ REMOVE the top SocialIcons — do NOT add it here */}
      
      <h2>Contact Me</h2>
      <p className="contact-subtitle">
        Share your idea, event or project – I’d be happy to connect.
      </p>

      {/* FORM */}
      <div className="contact-form-wrapper">
        <form onSubmit={handleSubmit} className="contact-form">
          
          <div className="form-row">
            <label>Name</label>
            <input
              name="name"
              type="text"
              required
              value={formState.name}
              onChange={handleChange}
              placeholder="Your name"
            />
          </div>

          <div className="form-row">
            <label>Email</label>
            <input
              name="email"
              type="email"
              required
              value={formState.email}
              onChange={handleChange}
              placeholder="your-email@gmail.com"
            />
          </div>

          <div className="form-row">
            <label>Message</label>
            <textarea
              name="message"
              rows="4"
              required
              value={formState.message}
              onChange={handleChange}
              placeholder="Type your message..."
            />
          </div>

          <button type="submit" className="btn-primary contact-submit">
            Send Message
          </button>
        </form>
      </div>

      {/* ✅ KEEP ONLY THIS ONE ICONBAR */}
      <SocialIcons />

    </section>
  );
};

export default Contact;
