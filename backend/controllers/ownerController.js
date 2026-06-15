const db = require("../config/db");

const getOwnerDashboard = (req, res) => {
  const ownerId = req.user.id;

  const query = `
    SELECT
      s.id AS store_id,
      s.name AS store_name,
      ROUND(AVG(r.rating), 1) AS average_rating,
      COUNT(r.id) AS total_ratings
    FROM stores s
    LEFT JOIN ratings r
      ON s.id = r.store_id
    WHERE s.owner_id = ?
    GROUP BY s.id, s.name
  `;

  db.query(query, [ownerId], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    res.status(200).json(results);
  });
};

const getUsersWhoRatedOwnerStore = (req, res) => {
  const ownerId = req.user.id;

  const query = `
    SELECT
      u.id AS user_id,
      u.name AS user_name,
      u.email,
      r.rating,
      r.created_at
    FROM stores s
    JOIN ratings r
      ON s.id = r.store_id
    JOIN users u
      ON r.user_id = u.id
    WHERE s.owner_id = ?
  `;

  db.query(query, [ownerId], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    res.status(200).json(results);
  });
};

module.exports = {
  getOwnerDashboard,
  getUsersWhoRatedOwnerStore,
};
