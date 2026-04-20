import React from 'react';

const BookingConfirmation = ({ bookingDetails, onNewBooking }) => {
  const {
    bookingId,
    userName,
    userEmail,
    userDepartment,
    eventName,
    eventDate,
    eventTime,
    venue,
    numberOfTickets,
    ticketPrice,
    totalAmount,
  } = bookingDetails;

  // Format date
  const formattedDate = new Date(eventDate).toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Handle Print
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="confirmation-container">
      {/* Success Header */}
      <div className="confirmation-header">
        <div className="success-icon">🎉</div>
        <h2>Booking Confirmed!</h2>
        <p>Your tickets have been successfully booked</p>
        <div className="booking-id">
          Booking ID: <strong>{bookingId}</strong>
        </div>
      </div>

      {/* Booking Summary */}
      <div className="booking-summary">
        <h3>📋 Booking Summary</h3>

        <div className="summary-section">
          <h4>👤 Attendee Details</h4>
          <div className="summary-grid">
            <div className="summary-row">
              <span className="summary-label">Name:</span>
              <span className="summary-value">{userName}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Email:</span>
              <span className="summary-value">{userEmail}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Department:</span>
              <span className="summary-value">{userDepartment}</span>
            </div>
          </div>
        </div>

        <div className="summary-section">
          <h4>🎪 Event Details</h4>
          <div className="summary-grid">
            <div className="summary-row">
              <span className="summary-label">Event:</span>
              <span className="summary-value">{eventName}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Date:</span>
              <span className="summary-value">{formattedDate}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Time:</span>
              <span className="summary-value">{eventTime}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Venue:</span>
              <span className="summary-value">{venue}</span>
            </div>
          </div>
        </div>

        <div className="summary-section">
          <h4>💳 Payment Details</h4>
          <div className="summary-grid">
            <div className="summary-row">
              <span className="summary-label">Tickets Booked:</span>
              <span className="summary-value">{numberOfTickets}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Price per Ticket:</span>
              <span className="summary-value">₹{ticketPrice}</span>
            </div>
            <div className="summary-row total-payment-row">
              <span className="summary-label">Total Amount Paid:</span>
              <span className="summary-value total-paid">₹{totalAmount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Important Notes */}
      <div className="important-notes">
        <h4>📌 Important Notes</h4>
        <ul>
          <li>✅ Please carry this booking confirmation to the event</li>
          <li>✅ Arrive 15 minutes before the event starts</li>
          <li>✅ Confirmation has been sent to {userEmail}</li>
          <li>✅ Tickets are non-refundable once booked</li>
          <li>✅ Carry your college ID card for verification</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="confirmation-actions">
        <button className="btn-print" onClick={handlePrint}>
          🖨️ Print Ticket
        </button>
        <button className="btn-new-booking" onClick={onNewBooking}>
          🎟️ Book More Tickets
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmation;
