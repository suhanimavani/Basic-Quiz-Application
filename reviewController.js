const Review = require("../models/Review");

exports.addReview = async (req, res) => {
  try {
    const { review } = req.body;

    if (!review) {
      return res.status(400).json({ message: "Review required" });
    }

    const newReview = await Review.create({ review });
    res.json(newReview);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};