import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const form = useRef();

  const [formData, setFormData] = useState({
    Name: '',
    Email: '',
    'Phone Number': '',
    'Subject/Title': '',
    Address: '',
    'Type of inquiry': '',
    Message: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.Name.trim()) newErrors.Name = 'Name is required';

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.Email.trim()) {
      newErrors.Email = 'Email is required';
    } else if (!emailPattern.test(formData.Email)) {
      newErrors.Email = 'Invalid email address';
    }

    if (formData['Phone Number']) {
      const phonePattern = /^\d{10}$/;
      if (!phonePattern.test(formData['Phone Number'])) {
        newErrors['Phone Number'] = 'Phone must be 10 digits';
      }
    }

    if (!formData['Subject/Title'].trim()) {
      newErrors['Subject/Title'] = 'Subject is required';
    }

    if (!formData['Type of inquiry']) {
      newErrors['Type of inquiry'] = 'Please select an inquiry type';
    }

    if (!formData.Message.trim()) newErrors.Message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (!validate()) return;

    emailjs.sendForm(
      'service_fj7qdt7',
      'template_so5gidk',
      form.current,
      'zFYfAuh1QCirdeSx3'
    )
      .then((result) => {
        alert('Message sent successfully!');
        form.current.reset();
        setFormData({
          Name: '',
          Email: '',
          'Phone Number': '',
          'Subject/Title': '',
          Address: '',
          'Type of inquiry': '',
          Message: ''
        });
        setErrors({});
      }, (error) => {
        alert('Something went wrong. Try again!');
      });
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Let’s Get in Touch</h2>
      <form ref={form} onSubmit={sendEmail} className="contact-form" noValidate>

        {/* Name */}
        <div className="form-group">
          <label htmlFor="Name">Your Name *</label>
          <input
            type="text"
            id="Name"
            name="Name"
            value={formData.Name}
            onChange={handleChange}
            required
          />
          {errors.Name && <small className="error">{errors.Name}</small>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="Email">Your Email *</label>
          <input
            type="email"
            id="Email"
            name="Email"
            value={formData.Email}
            onChange={handleChange}
            required
          />
          {errors.Email && <small className="error">{errors.Email}</small>}
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="Phone Number">Phone Number</label>
          <input
            type="tel"
            id="Phone Number"
            name="Phone Number"
            value={formData['Phone Number']}
            onChange={handleChange}
            maxLength="10"
          />
          {errors['Phone Number'] && <small className="error">{errors['Phone Number']}</small>}
        </div>

        {/* Subject */}
        <div className="form-group">
          <label htmlFor="Subject/Title">Subject / Title *</label>
          <input
            type="text"
            id="Subject/Title"
            name="Subject/Title"
            value={formData['Subject/Title']}
            onChange={handleChange}
            required
          />
          {errors['Subject/Title'] && <small className="error">{errors['Subject/Title']}</small>}
        </div>

        {/* Address */}
        <div className="form-group">
          <label htmlFor="Address">Address</label>
          <textarea
            id="Address"
            name="Address"
            rows="3"
            value={formData.Address}
            onChange={handleChange}
          />
        </div>

        {/* Inquiry Type */}
        <div className="form-group">
          <label htmlFor="Type of inquiry">Type of Inquiry *</label>
          <select
            id="Type of inquiry"
            name="Type of inquiry"
            value={formData['Type of inquiry']}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Choose one</option>
            <option value="general">General Question</option>
            <option value="support">Support</option>
            <option value="feedback">Feedback</option>
            <option value="other">Other</option>
          </select>
          {errors['Type of inquiry'] && <small className="error">{errors['Type of inquiry']}</small>}
        </div>

        {/* Message */}
        <div className="form-group">
          <label htmlFor="Message">Your Message *</label>
          <textarea
            id="Message"
            name="Message"
            rows="6"
            value={formData.Message}
            onChange={handleChange}
            required
          />
          {errors.Message && <small className="error">{errors.Message}</small>}
        </div>

        <button type="submit" className="submit-btn">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
