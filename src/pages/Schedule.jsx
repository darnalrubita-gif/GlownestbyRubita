function Schedule() {

  const booking = JSON.parse(
    localStorage.getItem("nailBooking")
  );

  return (
    <div className="page">

      <h1>Appointment Schedule</h1>

      <p className="page-intro">
        View appointment information and available time slots.
      </p>

      <div className="schedule-table">

        <table>

          <thead>

            <tr>
              <th>Customer</th>
              <th>Service</th>
              <th>Date</th>
              <th>Time</th>
              <th>Payment</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {booking ? (

              <tr>

                <td>
                  {booking.name}
                </td>

                <td>
                  {booking.service}
                </td>

                <td>
                  {booking.date}
                </td>

                <td>
                  {booking.time}
                </td>

                <td>
                  {booking.payment}
                </td>

                <td>
                  Pending
                </td>

              </tr>

            ) : (

              <tr>

                <td colSpan="6">
                  No booking requests yet.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      <div className="available-times">

        <h2>Available Time Slots</h2>

        <p>10:00 AM — Available</p>
        <p>11:00 AM — Available</p>
        <p>12:00 PM — Available</p>
        <p>2:00 PM — Available</p>
        <p>3:00 PM — Available</p>
        <p>4:00 PM — Available</p>

      </div>

    </div>
  );
}

export default Schedule;