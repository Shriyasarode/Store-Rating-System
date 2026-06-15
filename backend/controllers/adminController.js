const db = require("../config/db");

const getAdminDashboard = (req, res) => {
  const query = `
    SELECT
      (SELECT COUNT(*) FROM users) AS total_users,
      (SELECT COUNT(*) FROM stores) AS total_stores,
      (SELECT COUNT(*) FROM ratings) AS total_ratings
  `;

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    res.status(200).json(results[0]);
  });
};

const getAllUsers = (req, res) => {
  const { name, email, address, role } = req.query;

  let query = `
    SELECT id, name, email, address, role, created_at
    FROM users
    WHERE 1=1
  `;

  const values = [];

  if (name) {
    query += " AND name LIKE ?";
    values.push(`%${name}%`);
  }

  if (email) {
    query += " AND email LIKE ?";
    values.push(`%${email}%`);
  }

  if (address) {
    query += " AND address LIKE ?";
    values.push(`%${address}%`);
  }

  if (role) {
    query += " AND role = ?";
    values.push(role);
  }

  db.query(query, values, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    res.status(200).json(results);
  });
};

const getAllStores = (req, res) => {
  const { name, email, address } = req.query;

  let query = `
    SELECT
      s.id,
      s.name,
      s.email,
      s.address,
      s.owner_id,
      ROUND(AVG(r.rating), 1) AS average_rating,
      COUNT(r.id) AS total_ratings
    FROM stores s
    LEFT JOIN ratings r
      ON s.id = r.store_id
    WHERE 1=1
  `;

  const values = [];

  if (name) {
    query += " AND s.name LIKE ?";
    values.push(`%${name}%`);
  }

  if (email) {
    query += " AND s.email LIKE ?";
    values.push(`%${email}%`);
  }

  if (address) {
    query += " AND s.address LIKE ?";
    values.push(`%${address}%`);
  }

  query += `
    GROUP BY s.id, s.name, s.email, s.address, s.owner_id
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
  getAdminDashboard,
  getAllUsers,
  getAllStores,
};
