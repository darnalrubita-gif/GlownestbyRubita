function Home() {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">

          <p className="welcome">
            WELCOME TO
          </p>

          <h1>GlownestbyRubita</h1>

          <h2>
            Where Your Nails Glow With Confidence
          </h2>

          <p>
            Discover beautiful nail designs, professional
            nail services and easy online appointment booking.
          </p>

          <a href="/booking" className="book-button">
            Book Your Appointment
          </a>

        </div>
      </section>

      <section className="home-introduction">

        <h2>Beautiful Nails. Beautiful You.</h2>

        <p>
          GlownestbyRubita is a modern nail business created
          to provide stylish, creative and professional nail
          care services.
        </p>

        <div className="home-cards">

          <div className="home-card">
            <h3>💅 Quality Services</h3>
            <p>
              Professional nail services designed for your
              personal style.
            </p>
          </div>

          <div className="home-card">
            <h3>✨ Beautiful Designs</h3>
            <p>
              Explore unique nail designs for every occasion.
            </p>
          </div>

          <div className="home-card">
            <h3>📅 Easy Booking</h3>
            <p>
              Book your preferred service, date and time online.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;