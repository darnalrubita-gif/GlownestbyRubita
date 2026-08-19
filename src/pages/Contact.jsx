function Contact() {
  return (
    <div className="page">

      <h1>Contact Us</h1>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>
            📞 Phone: 9861817560
          </p>

          <p>
            📧 Email: glownestbyrubita@gmail.com
          </p>

          <p>
            📍 Location: Kathmandu, Nepal
          </p>

          <p>
            🕐 Opening Hours: 10:00 AM - 7:00 PM
          </p>

        </div>

        <div className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            placeholder="Your Message"
          ></textarea>

          <button>
            Send Message
          </button>

        </div>

      </div>

    </div>
  );
}

export default Contact;