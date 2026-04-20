import React, { useState } from 'react';

const BookingForm = ({ availableTickets, ticketPrice, onBooking }) => {

  // ===== Form State =====
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    numberOfTickets: '',
  });

  // ===== Error State =====
  const [errors, setErrors] = useState({});

  // ===== Loading State =====
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Department Options =====
  const departments = [
    "Select Department",
    "Computer Science & Engineering",
    "Information Technology",
    "Electronics & Communication",
    "Mechanical Engineering",
    "Civil Engineering",
    "Electrical Engineering",
    "Chemical Engineering",
    "Biotechnology",
    "MBA",
    "MCA",
    "Faculty / Staff",
    "Other",
  ];

  // ===== Handle Input Change =====
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // ===== Validation Function =====
  const validateForm = () => {
    const newErrors = {};

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = "❌ Name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "❌ Name must be at least 3 characters";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
      newErrors.name = "❌ Name should contain only letters";
    }

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = "❌ Email ID is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "❌ Please enter a valid email address";
    }

    // Department Validation
    if (
      !formData.department ||
      formData.department === "Select Department"
    ) {
      newErrors.department = "❌ Please select your department";
    }

    // Number of Tickets Validation
    if (!formData.numberOfTickets) {
      newErrors.numberOfTickets = "❌ Number of tickets is required";
    } else if (
      isNaN(formData.numberOfTickets) ||
      parseInt(formData.numberOfTickets) <= 0
    ) {
      newErrors.numberOfTickets = "❌ Number of tickets must be a positive number";
    } else if (parseInt(formData.numberOfTickets) > availableTickets) {
      newErrors.numberOfTickets = `❌ Only ${availableTickets} tickets available. Cannot book more than available tickets`;
    } else if (parseInt(formData.numberOfTickets) > 10) {
      newErrors.numberOfTickets = "❌ Maximum 10 tickets allowed per booking";
    }

    return newErrors;
  };

  // ===== Handle Form Submit =====
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      return;
    }

    // Simulate processing delay
    setTimeout(() => {
      onBooking({
        ...formData,
        numberOfTickets: parseInt(formData.numberOfTickets),
      });
      setIsSubmitting(false);
    }, 1000);
  };

  // ===== Handle Reset Form =====
  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      department: '',
      numberOfTickets: '',
    });
    setErrors({});
  };

  // ===== Calculate Total Amount =====
  const totalAmount =
    formData.numberOfTickets && parseInt(formData.numberOfTickets) > 0
      ? parseInt(formData.numberOfTickets) * ticketPrice
      : 0;

  return (
    <div className="booking-form-container">
      <div className="form-header">
        <h2>🎟️ Book Your Tickets</h2>
        <p>Fill in the details below to complete your booking</p>
      </div>

      {/* Sold Out Message */}
      {availableTickets === 0 ? (
        <div className="sold-out-message">
          <span className="sold-out-icon">😔</span>
          <h3>Sorry! Tickets are Sold Out</h3>
          <p>All tickets for this event have been booked.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>

          {/* Name Field */}
          <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
            <label htmlFor="name">
              Full Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && (
              <span className="error-message">{errors.name}</span>
            )}
          </div>

          {/* Email Field */}
          <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
            <label htmlFor="email">
              Email ID <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          {/* Department Field */}
          <div className={`form-group ${errors.department ? 'has-error' : ''}`}>
            <label htmlFor="department">
              Department <span className="required">*</span>
            </label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={errors.department ? 'input-error' : ''}
            >
              {departments.map((dept, index) => (
                <option key={index} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && (
              <span className="error-message">{errors.department}</span>
            )}
          </div>

          {/* Number of Tickets Field */}
          <div className={`form-group ${errors.numberOfTickets ? 'has-error' : ''}`}>
            <label htmlFor="numberOfTickets">
              Number of Tickets <span className="required">*</span>
            </label>
            <input
              type="number"
              id="numberOfTickets"
              name="numberOfTickets"
              value={formData.numberOfTickets}
              onChange={handleChange}
              placeholder="Enter number of tickets (Max: 10)"
              min="1"
              max={Math.min(availableTickets, 10)}
              className={errors.numberOfTickets ? 'input-error' : ''}
            />
            {errors.numberOfTickets && (
              <span className="error-message">{errors.numberOfTickets}</span>
            )}
          </div>

          {/* Total Amount Preview */}
          {totalAmount > 0 && (
            <div className="amount-preview">
              <div className="amount-row">
                <span>Tickets:</span>
                <span>{formData.numberOfTickets} × ₹{ticketPrice}</span>
              </div>
              <div className="amount-row total-row">
                <span>Total Amount:</span>
                <span className="total-amount">₹{totalAmount}</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="form-actions">
            <button
              type="button"
              className="btn-reset"
              onClick={handleReset}
            >
              🔄 Reset Form
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={isSubmitting || availableTickets === 0}
            >
              {isSubmitting ? (
                <span>⏳ Processing...</span>
              ) : (
                <span>✅ Book Now</span>
              )}
            </button>
          </div>

          <p className="mandatory-note">
            <span className="required">*</span> All fields are mandatory
          </p>
        </form>
      )}
    </div>
  );
};

export default BookingForm;
