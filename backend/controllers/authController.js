const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET = "mysecretkey";

// 🔥 Generic Login
exports.login = (req, res) => {
  const { email, password, role } = req.body;

  let table = "";

  if (role === "admin") table = "admins";
  else if (role === "teacher") table = "teachers";
  else if (role === "student") table = "students";
  else return res.status(400).json({ message: "Invalid role" });

  db.get(
    `SELECT * FROM ${table} WHERE email = ?`,
    [email],
    async (err, user) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!user) return res.status(400).json({ message: "User not found" });

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch)
        return res.status(400).json({ message: "Wrong password" });

      const token = jwt.sign(
        { id: user.id, role },
        SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        message: "Login successful",
        token,
        role,
      });
    }
  );
};