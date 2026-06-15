const db = require("../config/db");

const addStore = (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    const query = `
      INSERT INTO stores
      (name, email, address, owner_id)
      VALUES (?, ?, ?, ?)
    `;

    db.query(query, [name, email, address, owner_id], (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      res.status(201).json({
        message: "Store Added Successfully",
        storeId: result.insertId,
      });
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllStores = (req, res) => {
  const query = "SELECT * FROM stores";

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    res.status(200).json(results);
  });
};

const getStoreById = (req, res) => {
  const { id } = req.params;

  const query = "SELECT * FROM stores WHERE id = ?";

  db.query(query, [id], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Store Not Found",
      });
    }

    res.status(200).json(results[0]);
  });
};

const getStoreRating = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT
      store_id,
      ROUND(AVG(rating), 1) AS average_rating
    FROM ratings
    WHERE store_id = ?
    GROUP BY store_id
  `;

  db.query(query, [id], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "No Ratings Found",
      });
    }

    res.status(200).json(results[0]);
  });
};

const searchStores = (req, res) => {
  const userId = req.user.id;
  const { name, address } = req.query;

  let query = `
    SELECT
      s.id AS store_id,
      s.name AS store_name,
      s.address,
      ROUND(AVG(r.rating), 1) AS overall_rating,
      ur.rating AS user_submitted_rating
    FROM stores s
    LEFT JOIN ratings r
      ON s.id = r.store_id
    LEFT JOIN ratings ur
      ON s.id = ur.store_id AND ur.user_id = ?
    WHERE 1=1
  `;

  const values = [userId];

  if (name) {
    query += " AND s.name LIKE ?";
    values.push(`%${name}%`);
  }

  if (address) {
    query += " AND s.address LIKE ?";
    values.push(`%${address}%`);
  }

  query += `
    GROUP BY s.id, s.name, s.address, ur.rating
  `;

  db.query(query, values, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    res.status(200).json(results);
  });
};

module.exports = {
  addStore,
  getAllStores,
  getStoreById,
  getStoreRating,
  searchStores,
};
