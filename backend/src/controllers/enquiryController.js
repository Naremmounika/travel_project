const Enquiry = require("../models/Enquiry");

const createEnquiry = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      destination,
      travelDate,
      travelers,
      message,
    } = req.body;

    // Check required fields
    if (
      !name ||
      !email ||
      !phone ||
      !destination ||
      !travelDate ||
      !travelers
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // Validate phone
    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid 10-digit phone number.",
      });
    }

    // Validate travelers
    if (Number(travelers) < 1) {
      return res.status(400).json({
        success: false,
        message: "Number of travelers must be at least 1.",
      });
    }

    // Validate travel date
    const selectedDate = new Date(travelDate);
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
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      destination: destination.trim(),
      travelDate: selectedDate,
      travelers: Number(travelers),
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