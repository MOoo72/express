const express = require("express");
const fs = require("node:fs");
const path = require("node:path");

const app = express();
const PORT = 3000;
const usersFilePath = path.join(__dirname, "users.json");

app.use(express.json());

function readUsers() {
  return JSON.parse(fs.readFileSync(usersFilePath, "utf-8"));
}

function writeUsers(users) {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}

// 1) Add User
app.post("/user", (req, res) => {
  const { name, age, email } = req.body;

  if (!name || age === undefined || !email) {
    return res.status(400).json({ message: "name, age and email are required." });
  }

  const users = readUsers();

  const emailExists = users.some(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );

  if (emailExists) {
    return res.status(409).json({ message: "Email already exists." });
  }

  const nextId = users.length
    ? Math.max(...users.map((user) => Number(user.id))) + 1
    : 1;

  users.push({ id: nextId, name, age, email });
  writeUsers(users);

  return res.status(201).json({ message: "User added successfully." });
});

// 2) Update User by ID
app.patch("/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, age, email } = req.body;
  const users = readUsers();

  const userIndex = users.findIndex((user) => Number(user.id) === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User ID not found." });
  }

  if (email !== undefined) {
    const duplicateEmail = users.some(
      (user) =>
        Number(user.id) !== id &&
        user.email.toLowerCase() === email.toLowerCase()
    );

    if (duplicateEmail) {
      return res.status(409).json({ message: "Email already exists." });
    }
  }

  if (name !== undefined) users[userIndex].name = name;
  if (age !== undefined) users[userIndex].age = age;
  if (email !== undefined) users[userIndex].email = email;

  writeUsers(users);

  const updatedFields = Object.keys(req.body).filter((key) =>
    ["name", "age", "email"].includes(key)
  );

  const field = updatedFields.length === 1 ? ` ${updatedFields[0]}` : "";

  return res.status(200).json({
    message: `User${field} updated successfully.`,
  });
});

// 3) Delete User by ID
app.delete("/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const users = readUsers();

  const userIndex = users.findIndex((user) => Number(user.id) === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User ID not found." });
  }

  users.splice(userIndex, 1);
  writeUsers(users);

  return res.status(200).json({ message: "User deleted successfully." });
});

// 4) Get User by Name
app.get("/user/getByName", (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ message: "name query parameter is required." });
  }

  const users = readUsers();
  const user = users.find(
    (user) => user.name.toLowerCase() === String(name).toLowerCase()
  );

  if (!user) {
    return res.status(404).json({ message: "User name not found." });
  }

  return res.status(200).json(user);
});

// 5) Get All Users
app.get("/user", (req, res) => {
  return res.status(200).json(readUsers());
});

// 6) Filter Users by Minimum Age
app.get("/user/filter", (req, res) => {
  const minAge = Number(req.query.minAge);

  if (req.query.minAge === undefined || Number.isNaN(minAge)) {
    return res.status(400).json({
      message: "minAge query parameter is required and must be a number.",
    });
  }

  const users = readUsers();
  const filteredUsers = users.filter((user) => Number(user.age) >= minAge);

  if (filteredUsers.length === 0) {
    return res.status(404).json({ message: "no user found" });
  }

  return res.status(200).json(filteredUsers);
});

// 7) Get User by ID
app.get("/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const users = readUsers();
  const user = users.find((user) => Number(user.id) === id);

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  return res.status(200).json(user);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
