import { useState } from "react";

function Booking() {

  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    payment: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {

    setBooking({
      ...booking,
      [event.target.name]: event.target.value
    });

  }

  function handleSubmit(event) {

    event.preventDefault();

    localStorage.setItem(
      "nailBooking",
      JSON.stringify(booking)
    );

    setSubmitted(true);

  }

  return (
    <div className="page">

      <h1>Book Your Appointment</h1>

      <p className="page-intro">
        Fill in the form below to request your nail appointment.
      </p>

      {submitted && (

        <div className="success-message">

          Your appointment request has been submitted successfully!

        </div>

      )}

      <form
        className="booking-form"
        onSubmit={handleSubmit}
      >

        <label>Full Name</label>

        <input
          type="text"
          name="name"
          value={booking.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>

        <input
          type="email"
          name="email"
          value={booking.email}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>

        <input
          type="tel"
          name="phone"
          value={booking.phone}
          onChange={handleChange}
          required
        />

        <label>Select Service</label>

        <select
          name="service"
          value={booking.service}
          onChange={handleChange}
          required
        >

          <option value="">
            Choose a service
          </option>

          <option value="Classic Manicure">
            Classic Manicure - NPR 800
          </option>

          <option value="Luxury Pedicure">
            Luxury Pedicure - NPR 1,200
          </option>

          <option value="Gel Nails">
            Gel Nails - NPR 1,500
          </option>

          <option value="Acrylic Nails">
            Acrylic Nails - NPR 2,000
          </option>

          <option value="Nail Art">
            Nail Art - From NPR 500
          </option>

        </select>

        <label>Appointment Date</label>

        <input
          type="date"
          name="date"
          value={booking.date}
          onChange={handleChange}
          required
        />

        <label>Appointment Time</label>

        <select
          name="time"
          value={booking.time}
          onChange={handleChange}
          required
        >

          <option value="">
            Select time
          </option>

          <option value="10:00 AM">
            10:00 AM
          </option>

          <option value="11:00 AM">
            11:00 AM
          </option>

          <option value="12:00 PM">
            12:00 PM
          </option>

          <option value="2:00 PM">
            2:00 PM
          </option>

          <option value="3:00 PM">
            3:00 PM
          </option>

          <option value="4:00 PM">
            4:00 PM
          </option>

          <option value="5:00 PM">
            5:00 PM
          </option>

        </select>

        <label>Deposit / Payment</label>

        <select
          name="payment"
          value={booking.payment}
          onChange={handleChange}
          required
        >

          <option value="">
            Select payment option
          </option>

          <option value="Pay at Salon">
            Pay at Salon
          </option>

          <option value="10% Deposit">
            10% Deposit
          </option>

          <option value="Full Payment">
            Full Payment
          </option>

        </select>

        <label>Additional Message</label>

        <textarea
          name="message"
          value={booking.message}
          onChange={handleChange}
          placeholder="Tell us about your preferred nail design..."
        ></textarea>

        <button
          type="submit"
          className="book-button"
        >
          Submit Booking Request
        </button>

      </form>

    </div>
  );
}

export default Booking;