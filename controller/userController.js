const userServices = require("../service/userServices");

/**
 * Creates a new user.
 */
async function addUser(req, res, next) {
  try {
    const user = await userServices.addUser(req.body);
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Returns all users.
 */
async function getAllUsers(req, res, next) {
  try {
    const users = await userServices.getAllUsers();
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Returns a single user by ID.
 */
async function getAUser(req, res, next) {
  try {
    const user = await userServices.getAUser(req.params.id);
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Updates a user by ID.
 */
async function updateUser(req, res, next) {
  try {
    const user = await userServices.updateUser(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Deletes a user by ID.
 */
async function deleteUser(req, res, next) {
  try {
    const user = await userServices.deleteUser(req.params.id);
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser,
};
