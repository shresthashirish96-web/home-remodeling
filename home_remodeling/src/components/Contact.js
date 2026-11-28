import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    phone: "",
    address: "",
    email: "",
    projectType: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Project Inquiry:", formData);
    alert("Thank you! Your inquiry has been submitted.");

    setFormData({
      fname: "",
      lname: "",
      phone: "",
      address: "",
      email: "",
      projectType: "",
      message: "",
    });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* Left Side */}
        <div className="contact-info">
          <p className="contact-subtitle">LET'S CONNECT</p>

          <h2>
            Let's discuss
            <br />
            your next project.
          </h2>

          <p className="contact-description">
            Have a home remodeling idea? Tell us about it.
            We'd love to help you turn your vision into reality.
          </p>

          <div className="contact-detail">
            <h4>Service Areas</h4>
            <p>Kathmandu, Lalitpur, Bhaktapur</p>
          </div>

          <div className="contact-detail">
            <h4>Email Address</h4>
            <a href="mailto:your-email@example.com">
              your-email@example.com
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="contact-form">
          <h3>Get in Touch</h3>
          <p>Tell us a little about yourself and your project.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="fname"
                  placeholder="First name"
                  value={formData.fname}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="lname"
                  placeholder="Last name"
                  value={formData.lname}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="+977 98XXXXXXXX"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Address *</label>
              <input
                type="text"
                name="address"
                placeholder="Your address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Project Type</label>
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
              >
                <option value="">Select your project</option>
                <option value="Full Home Remodeling">
                  Full Home Remodeling
                </option>
                <option value="Kitchen Remodeling">
                  Kitchen Remodeling
                </option>
                <option value="Bathroom Remodeling">
                  Bathroom Remodeling
                </option>
                <option value="Interior Design">
                  Interior Design
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                rows="3"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Inquiry →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;