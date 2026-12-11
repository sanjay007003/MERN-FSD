const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const userRoute = require("./routes/userRoute");
const {
  notFoundMiddleware,
  errorMiddleware,
} = require("./middleware/errorMiddleware");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  const dbStates = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };

  res.status(200).json({
    success: true,
    status: "OK",
    message: "Server is healthy",
    database: dbStates[mongoose.connection.readyState] || "unknown",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/users", userRoute);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

async function startServer(port = process.env.PORT || 5000) {
  try {
    await connectDB();
    return app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
