const Enquiry = require("../models/Enquiry");

const createEnquiry = async (req, res) => {
  try {
    const {
      name,
      countryCode,
      email,
      phone,
      destination,
      travelDate,
      travelers,
      hotelCategory,
      children,
      message,
    } = req.body;

    // Required fields
    if (
      !name ||
      !countryCode ||
      !email ||
      !phone ||
      !destination ||
      !travelDate ||
      travelers === undefined ||
      !hotelCategory
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Validate name
    if (name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid name.",
      });
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // Validate country code
    const countryCodeRegex = /^\+\d{1,4}$/;

    if (!countryCodeRegex.test(countryCode.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid country code.",
      });
    }

    // Validate phone
    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid 10-digit phone number.",
      });
    }

    // Validate travelers
    if (Number(travelers) < 1) {
      return res.status(400).json({
        success: false,
        message: "Number of people must be at least 1.",
      });
    }

    // Validate children
    const numberOfChildren =
      children === undefined || children === ""
        ? 0
        : Number(children);

    if (!Number.isInteger(numberOfChildren) || numberOfChildren < 0) {
      return res.status(400).json({
        success: false,
        message: "Number of children cannot be negative.",
      });
    }

    // Validate hotel category
    const allowedHotelCategories = [
      "Standard",
      "Deluxe",
      "Luxury",
    ];

    if (!allowedHotelCategories.includes(hotelCategory)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid hotel category.",
      });
    }

    // Validate travel date
    const selectedDate = new Date(travelDate);

    if (Number.isNaN(selectedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid travel date.",
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return res.status(400).json({
        success: false,
        message: "Travel date cannot be in the past.",
      });
    }

    // Save enquiry
    const enquiry = await Enquiry.create({
      name: name.trim(),
      countryCode: countryCode.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      destination: destination.trim(),
      travelDate: selectedDate,
      travelers: Number(travelers),
      hotelCategory,
      children: numberOfChildren,
      message: message ? message.trim() : "",
    });

    return res.status(201).json({
      success: true,
      message:
        "Thank you! Our travel expert will contact you within 24 hours.",
      enquiryId: enquiry._id,
    });
  } catch (error) {
    console.error("Create enquiry error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};

module.exports = {
  createEnquiry,
};