const express = require("express");
const crypto = require("crypto");
const redisClient = require("../config/redis");

const router = express.Router();

// Generate OTP
router.post("/:id/generate-otp", async (req, res) => {
  try {
    const patientId = req.params.id;

    const otp = crypto.randomInt(100000, 1000000).toString();

    await redisClient.set(`otp:${patientId}`, otp, {
      EX: 120,
    });

    res.json({
      message: "OTP generated successfully",
      otp,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// Verify OTP
router.post("/:id/verify-otp", async (req, res) => {
  try {
    const patientId = req.params.id;
    const { otp } = req.body;

    //get the value associated with key otp from redis

    const savedOtp = await redisClient.get(`otp:${patientId}`);

    if (!savedOtp) {
      return res.status(400).json({
        message: "OTP expired or not found",
      });
    }

    if (savedOtp !== String(otp)) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    await redisClient.del(`otp:${patientId}`);

    res.json({
      message: "OTP verified successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

module.exports = router;
