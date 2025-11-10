// Main server file
const express = require("express");
const session = require("express-session");
const cors = require("cors");
const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000", // React frontend URL
    credentials: true,
  })
);

app.use(express.json());

// Session configuration
app.use(
  session({
    secret: "your-secret-key-change-this", // Change this in production
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // Set to true in production with HTTPS
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", require("./routes/users"));
app.use("/api/jobs", require("./routes/jobs"));

// Basic route for testing
app.get("/", (req, res) => {
  res.json({ message: "Auth Backend Server Running" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
