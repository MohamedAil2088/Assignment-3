// PART 1

// Q1
// The Event loop is a system in Node.js that checks if there is new work to do when an asynchronous task finishes it runs its callback

// Q2
// Libuv is a library used by Node.js it helps Node.js perform asynchronous tasks like reading files and handling network requests

// Q3
// Node.js sends the task to Libuv while the task is running Node.js continues doing other work when the task finishes the callback is executed

// Q4
// The call stack runs the functions the event queue stores finished callbacks the event loop moves callbacks from the event queue to the call stack when it is empty

// Q5
// The thread pool is a group of threads used for slow tasks like reading files the default size is 4 

// Q6
// Blocking waits until the task is finished before running the next line



// PART 2

const express = require("express");
const { resolve } = require("node:path");
const fs = require("fs");
const app = express();
const port = 3000;
const filePath = resolve(__dirname, "users.json");
app.listen(port, () => {
    console.log(`Server is running on port ${port} 👌`);
});

// Q1
// app.post("/user", (req, res, next) => {
//     req.body = "";
//     req.on("data", (chunk) => {
//         req.body += chunk;
//     });
//     req.on("end", () => {
//         req.body = JSON.parse(req.body);
//         const { name, age, email } = req.body;
//         let users = [];
    
//         if (fs.existsSync(filePath)) {
//             const fileData = fs.readFileSync(filePath, "utf-8");
//             if (fileData) {
//                 users = JSON.parse(fileData);
//             }
//         }
//         const emailExists = users.find((user) => user.email === email);
//         if (emailExists) {
//             return res.json({ message: "Email already exists." });
//         }
//         users.push({ name, age, email });
//         fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//         return res.json({ message: "User added successfully." });
//     });
// });

// Q2
// app.patch("/user/:id", (req, res, next) => {
//     const userId = req.params.id;
//     req.body = "";
//     req.on("data", (chunk) => {
//         req.body += chunk;
//     });
//     req.on("end", () => {
//         let parsedBody = {};
//         if (req.body) {
//             parsedBody = JSON.parse(req.body);
//         }
//         let users = [];
//         if (fs.existsSync(filePath)) {
//             const fileData = fs.readFileSync(filePath, "utf-8");
//             if (fileData) {
//                 users = JSON.parse(fileData);
//             }
//         }
//         const userIndex = users.findIndex((user) => user.id == userId);
//         if (userIndex === -1) {
//             return res.json({ message: "User ID not found." });
//         }
//         if (parsedBody.name) users[userIndex].name = parsedBody.name;
//         if (parsedBody.age) users[userIndex].age = parsedBody.age;
//         if (parsedBody.email) users[userIndex].email = parsedBody.email;
//         fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
//         return res.json({ message: "User updated successfully." });
//     });
// });

// Q3
// app.delete("/user{/:id}", (req, res, next) => {
//     let userId = req.params.id;
//     req.body = "";
//     req.on("data", (chunk) => {
//         req.body += chunk;
//     });
//     req.on("end", () => {
//         let parsedBody = {};
//         if (req.body) {
//             try {
//                 parsedBody = JSON.parse(req.body);
//             } catch (error) {
//             }
//         }
//         if (!userId && parsedBody.id) {
//             userId = parsedBody.id;
//         }
//         let users = [];
//         if (fs.existsSync(filePath)) {
//             const fileData = fs.readFileSync(filePath, "utf-8");
//             if (fileData) {
//                 users = JSON.parse(fileData);
//             }
//         }

//         const userIndex = users.findIndex((user) => user.id == userId);

//         if (userIndex === -1) {
//             return res.json({ message: "User ID not found." });
//         }

//         users.splice(userIndex, 1);

//         fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//         return res.json({ message: "User deleted successfully." });
//     });
// });

// Q4
// app.get("/user/getByName", (req, res, next) => {
//     const userName = req.query.name;
//     let users = [];
//     if (fs.existsSync(filePath)) {
//         const fileData = fs.readFileSync(filePath, "utf-8");
//         if (fileData) {
//             users = JSON.parse(fileData);
//         }
//     }
//     const user = users.find((u) => u.name.toLowerCase() === userName.toLowerCase());    
//     if (!user) {
//         return res.json({ message: "User name not found." });
//     }
//     return res.json(user);
// });

// Q5
// app.get("/user", (req, res, next) => {
//     let users = [];
//     if (fs.existsSync(filePath)) {
//         const fileData = fs.readFileSync(filePath, "utf-8");
//                 if (fileData) {
//             users = JSON.parse(fileData);
//         }
//     }
//     return res.json(users);
// });

// Q6
// app.get("/user/filter", (req, res, next) => {
//     const minAge = parseInt(req.query.minAge);
//     let users = [];
//     if (fs.existsSync(filePath)) {
//         const fileData = fs.readFileSync(filePath, "utf-8");
//         if (fileData) {
//             users = JSON.parse(fileData);
//         }
//     }
//     const filteredUsers = users.filter((u) => u.age >= minAge);
//     if (filteredUsers.length === 0) {
//         return res.json({ message: "no user found" });
//     }
//     return res.json(filteredUsers);
// });

// Q7
// app.get("/user/:id", (req, res, next) => {
//     const userId = req.params.id;
//     let users = [];
//     if (fs.existsSync(filePath)) {
//         const fileData = fs.readFileSync(filePath, "utf-8");
//         if (fileData) {
//             users = JSON.parse(fileData);
//         }
//     }
//     const user = users.find((u) => String(u.id) === userId);
//     if (!user) {
//         return res.json({ message: "User not found." });
//     }
//     return res.json(user);
// });