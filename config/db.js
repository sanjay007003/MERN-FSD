const mongoose = require("mongoose");

const DEFAULT_MONGO_URI = "mongodb://127.0.0.1:27017/mern_fsd";

/**
 * Establishes a connection to MongoDB using Mongoose.
 * @param {string} [uri] - Optional MongoDB connection string.
 * @returns {Promise<typeof mongoose>} Connected Mongoose instance.
 */
async function connectDB(uri = process.env.MONGO_URI || DEFAULT_MONGO_URI) {
  try {
    const connection = await mongoose.connect(uri);
    console.log(
      `MongoDB connected: ${connection.connection.host}/${connection.connection.name}`
    );
    return connection;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    throw error;
  }
}

module.exports = connectDB;
