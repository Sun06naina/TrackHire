
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const applicationRoutes = require("./routes/applicationRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Welcome API
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to TrackHire API!",
    status: "Server is running"
  });
});

// Application routes
app.use("/api/applications", applicationRoutes);

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
