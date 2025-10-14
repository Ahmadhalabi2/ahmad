import React, { useState } from 'react';
import './contact-page.css';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import phone from '../../../src/assets/images/Vector (5).svg';
import msg from '../../../src/assets/images/Vector (6).svg';


const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('شكرا لتواصلك معنا سيتم الرد على رسالتك قريبا');
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <div className="contact-container">
       <nav className="breadcrumb">
              <Link to="/home">Home</Link> / <span>Contact</span>
            </nav>
      <div className="contact-left">
        <div className="contact-section">
          <div className="section-row">
            <div className="icon-circle">
              <img src={phone} className="section-icon" alt="Phone" />
            </div>
            <h2>Call To Us</h2>
          </div>
          <p>We are available 24/7, 7 days a week.</p>
          <p className="phone-number">Phone: +963991667426</p>

          <div className="section-row">
            <div className="icon-circle">
              <img src={msg} className="section-icon" alt="Message" />
            </div>
            <h2>Write To US</h2>
          </div>
          <p>Fill out our form and we will contact you within 24 hours.</p>
          <p className="email">Emails: ahalabi89@gmail.com</p>
          <p className="email">Emails: aalhalabi517@gmail.com</p>
        </div>
      </div>
      <div className="contact-right">
        <h1>Contact</h1>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-row">
            <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Your Name *" required />
            <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Your Email *" required />
            <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Your Phone *" required />
          </div>
          <textarea name="message" value={formData.message} onChange={handleInputChange} placeholder="Your Message *" rows={5} required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
