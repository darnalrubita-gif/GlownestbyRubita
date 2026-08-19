const services = [
  {
    name: "Classic Manicure",
    price: "NPR 800",
    description:
      "Basic nail cleaning, shaping, cuticle care and polish."
  },
  {
    name: "Luxury Pedicure",
    price: "NPR 1,200",
    description:
      "Relaxing foot care with nail shaping, scrub and polish."
  },
  {
    name: "Gel Nails",
    price: "NPR 1,500",
    description:
      "Long-lasting gel polish with a glossy professional finish."
  },
  {
    name: "Acrylic Nails",
    price: "NPR 2,000",
    description:
      "Durable acrylic extensions customized to your preferred style."
  },
  {
    name: "Nail Art",
    price: "From NPR 500",
    description:
      "Creative nail art designs customized to your personality."
  },
  {
    name: "Gel Extensions",
    price: "NPR 2,200",
    description:
      "Elegant extensions with a natural and stylish finish."
  }
];

function Services() {
  return (
    <div className="page">

      <h1>Our Services</h1>

      <p className="page-intro">
        Choose from our range of professional nail services.
      </p>

      <div className="service-grid">

        {services.map((service, index) => (

          <div className="service-card" key={index}>

            <h2>{service.name}</h2>

            <p>
              {service.description}
            </p>

            <h3>{service.price}</h3>

            <a href="/booking" className="book-button">
              Book Now
            </a>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Services;