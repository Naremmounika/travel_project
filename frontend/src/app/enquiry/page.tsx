"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import "./index.css";

interface FormData {
  name: string;
  countryCode: string;
  email: string;
  phone: string;
  destination: string;
  travelDate: string;
  travelers: number;
  hotelCategory: string;
  children: number;
  message: string;
}

interface FormErrors {
  name?: string;
  countryCode?: string;
  email?: string;
  phone?: string;
  destination?: string;
  travelDate?: string;
  travelers?: string;
  hotelCategory?: string;
  children?: string;
  message?: string;
}

const initialFormData: FormData = {
  name: "",
  countryCode: "+91",
  email: "",
  phone: "",
  destination: "",
  travelDate: "",
  travelers: 1,
  hotelCategory: "",
  children: 0,
  message: "",
};

export default function EnquiryPage() {
  const router = useRouter();

  const [formData, setFormData] =
    useState<FormData>(initialFormData);

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] =
    useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "travelers" || name === "children"
          ? Number(value)
          : value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setStatus("");
  };

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const destination = formData.destination.trim();

    // Name
    if (!name) {
      newErrors.name = "Please enter your name.";
    } else if (name.length < 2) {
      newErrors.name =
        "Name must contain at least 2 characters.";
    } else if (!/^[A-Za-z\s]+$/.test(name)) {
      newErrors.name =
        "Name can contain only letters and spaces.";
    }

    // Country code
    if (!formData.countryCode) {
      newErrors.countryCode =
        "Please select a country code.";
    }

    // Email
    if (!email) {
      newErrors.email =
        "Please enter your email address.";
    } else if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
        email
      )
    ) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    // Phone
    if (!phone) {
      newErrors.phone =
        "Please enter your phone number.";
    } else if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone =
        "Please enter a valid 10-digit phone number.";
    }

    // Destination
    if (!destination) {
      newErrors.destination =
        "Please enter your destination.";
    }

    // Travel date
    if (!formData.travelDate) {
      newErrors.travelDate =
        "Please select your travel date.";
    } else {
      const selectedDate = new Date(
        formData.travelDate + "T00:00:00"
      );

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        newErrors.travelDate =
          "Travel date cannot be in the past.";
      }
    }

    // Travelers
    if (
      !formData.travelers ||
      formData.travelers < 1
    ) {
      newErrors.travelers =
        "Please enter at least 1 traveler.";
    }

    // Hotel category
    if (!formData.hotelCategory) {
      newErrors.hotelCategory =
        "Please select a hotel category.";
    } else if (
      !["Standard", "Deluxe", "Luxury"].includes(
        formData.hotelCategory
      )
    ) {
      newErrors.hotelCategory =
        "Please select a valid hotel category.";
    }

    // Children
    if (formData.children < 0) {
      newErrors.children =
        "Number of children cannot be negative.";
    }

    // Message
    const message = formData.message.trim();

    if (!message) {
      newErrors.message =
        "Please tell us about your trip.";
    } else if (message.length < 10) {
      newErrors.message =
        "Please provide at least 10 characters about your trip.";
    }

    return newErrors;
  };

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setStatus("");

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/enquiry",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            countryCode: formData.countryCode,
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            destination: formData.destination.trim(),
            travelDate: formData.travelDate,
            travelers: formData.travelers,
            hotelCategory: formData.hotelCategory,
            children: formData.children,
            message: formData.message.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setStatus(
          data.message ||
            "Unable to submit your enquiry."
        );
        return;
      }

      setFormData(initialFormData);
      setErrors({});
      setShowSuccessPopup(true);
    } catch (error) {
      console.error(error);

      setStatus(
        "Unable to connect to the server. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeSuccessPopup = () => {
    setShowSuccessPopup(false);
    router.push("/");
  };

  return (
    <>
      <main className="enquiry-page">
        <div className="enquiry-container">

          {/* Heading */}
          <div className="enquiry-heading">
            <span>PLAN YOUR TRIP</span>

            <h1>Let&apos;s Create Your Journey</h1>

            <p>
              Tell us about your travel plans and we&apos;ll
              help you create an unforgettable experience.
            </p>
          </div>

          {/* Form */}
          <form
            className="enquiry-form"
            onSubmit={handleSubmit}
            noValidate
          >

            {/* Name + Email */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={
                    errors.name
                      ? "input-error"
                      : ""
                  }
                />

                {errors.name && (
                  <p className="field-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className={
                    errors.email
                      ? "input-error"
                      : ""
                  }
                />

                {errors.email && (
                  <p className="field-error">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Country Code + Phone */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="countryCode">
                  Country Code
                </label>

                <select
                  id="countryCode"
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleChange}
                  className={
                    errors.countryCode
                      ? "input-error"
                      : ""
                  }
                >
                  <option value="+91">
                    India (+91)
                  </option>
                  <option value="+1">
                    USA / Canada (+1)
                  </option>
                  <option value="+44">
                    United Kingdom (+44)
                  </option>
                  <option value="+61">
                    Australia (+61)
                  </option>
                  <option value="+971">
                    UAE (+971)
                  </option>
                  <option value="+254">
                    Kenya (+254)
                  </option>
                  <option value="+94">
                    Sri Lanka (+94)
                  </option>
                  <option value="+84">
                    Vietnam (+84)
                  </option>
                  <option value="+255">
                    Tanzania (+255)
                  </option>
                  <option value="+354">
                    Iceland (+354)
                  </option>
                </select>

                {errors.countryCode && (
                  <p className="field-error">
                    {errors.countryCode}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  Contact Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit phone number"
                  maxLength={10}
                  className={
                    errors.phone
                      ? "input-error"
                      : ""
                  }
                />

                {errors.phone && (
                  <p className="field-error">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Destination + Travel Date */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="destination">
                  Destination
                </label>

                <input
                  id="destination"
                  name="destination"
                  type="text"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Where do you want to go?"
                  className={
                    errors.destination
                      ? "input-error"
                      : ""
                  }
                />

                {errors.destination && (
                  <p className="field-error">
                    {errors.destination}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="travelDate">
                  Travel Date
                </label>

                <input
                  id="travelDate"
                  name="travelDate"
                  type="date"
                  value={formData.travelDate}
                  min={
                    new Date().toISOString().split("T")[0]
                  }
                  onChange={handleChange}
                  className={
                    errors.travelDate
                      ? "input-error"
                      : ""
                  }
                />

                {errors.travelDate && (
                  <p className="field-error">
                    {errors.travelDate}
                  </p>
                )}
              </div>
            </div>

            {/* Travelers + Hotel */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="travelers">
                  Number of People
                </label>

                <input
                  id="travelers"
                  name="travelers"
                  type="number"
                  min="1"
                  value={formData.travelers}
                  onChange={handleChange}
                  className={
                    errors.travelers
                      ? "input-error"
                      : ""
                  }
                />

                {errors.travelers && (
                  <p className="field-error">
                    {errors.travelers}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="hotelCategory">
                  Hotel Category
                </label>

                <select
                  id="hotelCategory"
                  name="hotelCategory"
                  value={formData.hotelCategory}
                  onChange={handleChange}
                  className={
                    errors.hotelCategory
                      ? "input-error"
                      : ""
                  }
                >
                  <option value="">
                    Select hotel category
                  </option>
                  <option value="Standard">
                    Standard
                  </option>
                  <option value="Deluxe">
                    Deluxe
                  </option>
                  <option value="Luxury">
                    Luxury
                  </option>
                </select>

                {errors.hotelCategory && (
                  <p className="field-error">
                    {errors.hotelCategory}
                  </p>
                )}
              </div>
            </div>

            {/* Children */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="children">
                  Number of Children
                </label>

                <input
                  id="children"
                  name="children"
                  type="number"
                  min="0"
                  value={formData.children}
                  onChange={handleChange}
                  className={
                    errors.children
                      ? "input-error"
                      : ""
                  }
                />

                {errors.children && (
                  <p className="field-error">
                    {errors.children}
                  </p>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="form-group">
              <label htmlFor="message">
                Tell us about your trip
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your travel plans..."
                className={
                  errors.message
                    ? "input-error"
                    : ""
                }
              />

              {errors.message && (
                <p className="field-error">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Submitting..."
                : "Submit Enquiry"}
            </button>

            {/* Backend Error */}
            {status && (
              <p className="form-status error">
                {status}
              </p>
            )}
          </form>
        </div>
      </main>

      {/* Success Popup */}
      {showSuccessPopup && (
        <div
          className="success-overlay"
          onClick={closeSuccessPopup}
        >
          <div
            className="success-popup"
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <div className="success-icon">
              ✓
            </div>

            <h2>
              Enquiry Submitted!
            </h2>

            <p>
              Thank you for choosing Travel
              Unbounded. We&apos;ve received your
              enquiry and will contact you soon.
            </p>

            <button
              type="button"
              className="success-button"
              onClick={closeSuccessPopup}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}