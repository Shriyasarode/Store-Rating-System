const db = require("../config/db");
const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const { validateUserInput } = require("../validations/authValidation");

const register = async (req, res) => {
  try {
    // const { name, email, password, address } = req.body;
    const { name, email, password, address, role } = req.body;

    const validationError = validateUserInput(name, email, password, address);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    // Check if email already exists
    const checkQuery = "SELECT * FROM users WHERE email = ?";

    db.query(checkQuery, [email], async (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      if (result.length > 0) {
        return res.status(400).json({
          message: "Email already registered",
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      const insertQuery = `INSERT INTO users
        (name,email,password,address,role)
        VALUES (?,?,?,?,?)`;

      db.query(
        insertQuery,
        // [name, email, hashedPassword, address, "USER"],
        [name, email, hashedPassword, address, role || "USER"],
        (err, result) => {
          if (err) {
            return res.status(500).json({
              message: err.message,
            });
          }

          res.status(201).json({
            message: "User Registered Successfully",
          });
        },
      );
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const login = (req, res) => {
  try {
    const { email, password } = req.body;

    const query = "SELECT * FROM users WHERE email = ?";

    db.query(query, [email], async (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const user = result[0];

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(401).json({
          message: "Invalid Password",
        });
      }

      console.log("Login Secret:", process.env.JWT_SECRET);

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
        },
      );

      res.status(200).json({
        message: "Login Successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { oldPassword, newPassword } = req.body;

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;

    if (!newPassword || !passwordRegex.test(newPassword)) {
      return res.status(400).json({
        message:
          "New password must be 8-16 characters and include at least one uppercase letter and one special character",
      });
    }

    const query = "SELECT * FROM users WHERE id = ?";

    db.query(query, [userId], async (err, results) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      const user = results[0];

      const isMatch = await bcrypt.compare(oldPassword, user.password);

      if (!isMatch) {
        return res.status(401).json({
          message: "Old password is incorrect",
        });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      const updateQuery = "UPDATE users SET password = ? WHERE id = ?";

      db.query(updateQuery, [hashedPassword, userId], (err) => {
        if (err) {
          return res.status(500).json({
            message: err.message,
          });
        }

        res.status(200).json({
          message: "Password Changed Successfully",
        });
      });
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  register,
  login,
  changePassword,
};
