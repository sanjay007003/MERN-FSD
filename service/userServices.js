const User = require("../model/userSchema");
const { AppError } = require("../middleware/errorMiddleware");

/**
 * Creates and persists a new user.
 * @param {Object} userData
 * @returns {Promise<Object>}
 */
async function addUser(userData) {
  return User.create(userData || {});
}

/**
 * Retrieves all users from the database.
 * @returns {Promise<Array<Object>>}
 */
async function getAllUsers() {
  return User.find().sort({ createdAt: -1 });
}

/**
 * Retrieves a single user by ID.
 * @param {string} id
 * @returns {Promise<Object>}
 */
async function getAUser(id) {
  const user = await User.findById(id);
  if (!user) {
    throw new AppError("User not found", 404);
  }
  return user;
}

/**
 * Updates an existing user by ID while enforcing schema validators.
 * @param {string} id
 * @param {Object} updateData
 * @returns {Promise<Object>}
 */
async function updateUser(id, updateData) {
  if (!updateData || Object.keys(updateData).length === 0) {
    throw new AppError("Update payload cannot be empty", 400);
  }

  const updatedUser = await User.findByIdAndUpdate(id, updateData, {
    returnDocument: "after",
    runValidators: true,
  });

  if (!updatedUser) {
    throw new AppError("User not found", 404);
  }

  return updatedUser;
}

/**
 * Deletes a user by ID.
 * @param {string} id
 * @returns {Promise<Object>}
 */
async function deleteUser(id) {
  const deletedUser = await User.findByIdAndDelete(id);
  if (!deletedUser) {
    throw new AppError("User not found", 404);
  }
  return deletedUser;
}

module.exports = {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser,
};
