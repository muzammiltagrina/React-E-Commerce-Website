import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import LogoSlider from '../components/LogoSlider'; 

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page" style={{ padding: '60px 0' }}>
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 40px' }}>
          Have questions or feedback? We'd love to hear from you. Reach out to us and our team will get back to you as soon as possible.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Get in Touch</h3>
            
            <div style={{ marginBottom: '25px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ background: '#6a11cb', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '15px', color: 'white' }}>
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 style={{ marginBottom: '5px' }}>Address</h4>
                  <p>1234 Street Name, City, Country</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ background: '#6a11cb', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '15px', color: 'white' }}>
                  <FaPhone />
                </div>
                <div>
                  <h4 style={{ marginBottom: '5px' }}>Phone</h4>
                  <p>+123 456 7890</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ background: '#6a11cb', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '15px', color: 'white' }}>
                  <FaEnvelope />
                </div>
                <div>
                  <h4 style={{ marginBottom: '5px' }}>Email</h4>
                  <p>info@zammystore.com</p>
                </div>
              </div>
            </div>

            <div style={{ background: '#f8f9fa', padding: '25px', borderRadius: '10px' }}>
              <h4 style={{ marginBottom: '15px' }}>Business Hours</h4>
              <p>Monday - Friday: 9am - 6pm</p>
              <p>Saturday: 10am - 4pm</p>
              <p>Sunday: Closed</p>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Send us a Message</h3>
            <form onSubmit={handleSubmit} style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '12px 15px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1rem' }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '12px 15px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1rem' }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="subject" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '12px 15px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1rem' }}
                />
              </div>

              <div style={{ marginBottom: '25px' }}>
                <label htmlFor="message" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  style={{ width: '100%', padding: '12px 15px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1rem', resize: 'vertical' }}
                ></textarea>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '15px' }}>
                <FaPaperPlane style={{ marginRight: '10px' }} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
      <LogoSlider />
    </div>
  );
};

export default Contact;