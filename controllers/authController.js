const users = require("../data/users");

exports.login = (req, res) => {

  const { email, password } = req.body;

  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.password !== password) {
    return res.status(401).json({ message: "User not authorized" });
  }

  res.json({ message: "User login successful" });
};