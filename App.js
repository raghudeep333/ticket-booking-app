import React, { useState } from 'react';
import EventDetails from "./components/EventDetails";
import BookingForm from './components/BookingForm';
import BookingConfirmation from './components/BookingConfirmation';
import './App.css';

const App = () => {

  // ===== Event Data =====
  const [eventData, setEventData] = useState({
    eventName: "TechFest 2025 - National Technical Symposium",
    departmentName: "Department of Computer Science & Engineering",
    eventDate: "2025-03-15",
    eventTime: "10:00 AM - 05:00 PM",
    venue: "Main Auditorium, Block A, Ground Floor",
    ticketPrice: 299,
    availableTickets: 100,
    totalTickets: 100,
  });

  // ===== Booking State =====
  const [bookingDetails, setBookingDetails] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // ===== Handle Booking Submission =====
  const handleBooking = (formData) => {
    const totalAmount = formData.numberOfTickets * eventData.ticketPrice;

    // Update available tickets
    setEventData((prevData) => ({
      ...prevData,
      availableTickets: prevData.availableTickets - formData.numberOfTickets,
    }));

    // Set booking details for confirmation
    setBookingDetails({
      userName: formData.name,
      userEmail: formData.email,
      userDepartment: formData.department,
      eventName: eventData.eventName,
      eventDate: eventData.eventDate,
      eventTime: eventData.eventTime,
      venue: eventData.venue,
      numberOfTickets: formData.numberOfTickets,
      ticketPrice: eventData.ticketPrice,
      totalAmount: totalAmount,
      bookingId: "BK" + Math.floor(Math.random() * 100000),
    });

    setShowConfirmation(true);
  };

  // ===== Handle Reset / New Booking =====
  const handleNewBooking = () => {
    setShowConfirmation(false);
    setBookingDetails(null);
  };

  return (
    <div className="app-container">
      {/* ===== Header ===== */}
      <header className="app-header">
        <div className="header-content">
          <h1>🎓 Department Event Ticket Booking</h1>
          <p>Book your tickets for exciting department events!</p>
        </div>
      </header>

      {/* ===== Main Content ===== */}
      <main className="main-content">
        {/* Event Details Component */}
        <EventDetails eventData={eventData} />

        {/* Conditional Rendering - Show Form or Confirmation */}
        {!showConfirmation ? (
          <BookingForm
            availableTickets={eventData.availableTickets}
            ticketPrice={eventData.ticketPrice}
            onBooking={handleBooking}
          />
        ) : (
          <BookingConfirmation
            bookingDetails={bookingDetails}
            onNewBooking={handleNewBooking}
          />
        )}
      </main>

      {/* ===== Footer ===== */}
      <footer className="app-footer">
        <p>© 2025 Department Event Management System | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default App;
