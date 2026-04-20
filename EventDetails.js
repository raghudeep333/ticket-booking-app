import React from "react";

const EventDetails = ({ eventData }) => {
  const {
    eventName,
    departmentName,
    eventDate,
    eventTime,
    venue,
    ticketPrice,
    availableTickets,
    totalTickets,
  } = eventData;

  // Format date nicely
  const formattedDate = new Date(eventDate).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Calculate ticket availability percentage
  const availabilityPercent = (availableTickets / totalTickets) * 100;

  // Determine availability status
  const getAvailabilityStatus = () => {
    if (availableTickets === 0)
      return { text: "SOLD OUT", color: "#e74c3c" };
    if (availabilityPercent <= 20)
      return { text: "Almost Full!", color: "#e67e22" };
    if (availabilityPercent <= 50)
      return { text: "Filling Fast", color: "#f39c12" };
    return { text: "Available", color: "#27ae60" };
  };

  const status = getAvailabilityStatus();

  return (
    <div className="event-details-container">
      <div className="event-banner">
        <div className="event-icon">🎉</div>
        <h2>{eventName}</h2>
        <p>{departmentName}</p>
      </div>

      <div>
        <p><b>Date:</b> {formattedDate}</p>
        <p><b>Time:</b> {eventTime}</p>
        <p><b>Venue:</b> {venue}</p>
        <p><b>Price:</b> ₹{ticketPrice}</p>
      </div>

      <div>
        <p style={{ color: status.color }}>{status.text}</p>
        <p>
          {availableTickets} / {totalTickets} tickets available
        </p>
      </div>
    </div>
  );
};

export default EventDetails;