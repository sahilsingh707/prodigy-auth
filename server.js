const express = require("express");
const bcrypt = require("bcryptjs");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(
    session({
        secret: "mysecretkey",
        resave: false,
        saveUninitialized: false
    })
);

const users = [];

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/register", async(req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ username, password: hashedPassword });
    res.send("User registered! <a href='/'>Go back</a>");
});

app.post("/login", async(req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user) return res.send("User not found! <a href='/'>Go back</a>");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.send("Invalid password! <a href='/'>Go back</a>");

    req.session.user = username;
    res.send(`Welcome ${username}! <a href='/protected'>Go to protected page</a>`);
});

app.get("/protected", (req, res) => {
    if (!req.session.user) return res.send("Access denied! <a href='/'>Login</a>");
    res.send(`This is a protected page. Hello, ${req.session.user}! <a href='/logout'>Logout</a>`);
});

app.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/");
    });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));