const db = require("../config/db");

const submitRating = (req, res) => {
  try {
    const { store_id, rating } = req.body;
    const user_id = req.user.id;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5",
      });
    }

    // Check if rating already exists
    const checkQuery =
      "SELECT * FROM ratings WHERE user_id = ? AND store_id = ?";

    db.query(checkQuery, [user_id, store_id], (err, results) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      // Rating already exists
      if (results.length > 0) {
        const updateQuery =
          "UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?";

        db.query(updateQuery, [rating, user_id, store_id], (err) => {
          if (err) {
            return res.status(500).json({
              message: err.message,
            });
          }

          return res.status(200).json({
            message: "Rating Updated Successfully",
          });
        });
      }

      // New rating
      else {
        const insertQuery = `
            INSERT INTO ratings
            (user_id, store_id, rating)
            VALUES (?, ?, ?)
          `;

        db.query(insertQuery, [user_id, store_id, rating], (err) => {
          if (err) {
            return res.status(500).json({
              message: err.message,
            });
          }

          return res.status(201).json({
            message: "Rating Submitted Successfully",
          });
        });
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getMyRatings = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT
      r.id AS rating_id,
      s.id AS store_id,
      s.name AS store_name,
      s.address AS store_address,
      r.rating,
      r.created_at
    FROM ratings r
    JOIN stores s
      ON r.store_id = s.id
    WHERE r.user_id = ?
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    res.status(200).json(results);
  });
};

module.exports = {
  submitRating,
  getMyRatings,
};
