const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const USERS_FILE = path.join(__dirname, "users.json");

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("../"));

function loadUsers() {
  if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, "[]");
  return JSON.parse(fs.readFileSync(USERS_FILE));
}

function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

app.post("/signup", (req, res) => {
  const users = loadUsers();
  const { name, email, password } = req.body;
  if (users.find(u => u.email === email)) return res.json({ success: false });
  const newUser = { id: Date.now(), name, email, password };
  users.push(newUser);
  saveUsers(users);
  res.json({ success: true, userId: newUser.id });
});

app.post("/login", (req, res) => {
  const users = loadUsers();
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.json({ success: false });
  res.json({ success: true, userId: user.id });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));


// ================= backend/users.json =================
[]
app.get("/user", (req, res) => {
  const users = loadUsers();
  const user = users.find(u => u.id == req.query.id);
  if (!user) return res.json({ success: false });
  res.json({ success: true, user });
});
