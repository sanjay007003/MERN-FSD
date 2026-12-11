const express = require("express");
const {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser,
} = require("../controller/userController");

const router = express.Router();

// Register static paths before dynamic :id routes so "/getAllUsers" is not treated as an ID.
router.post("/", addUser);
router.post("/addUser", addUser);

router.get("/", getAllUsers);
router.get("/getAllUsers", getAllUsers);

router.get("/getAUser/:id", getAUser);
router.get("/:id", getAUser);

router.put("/updateUser/:id", updateUser);
router.put("/:id", updateUser);
router.patch("/updateUser/:id", updateUser);
router.patch("/:id", updateUser);

router.delete("/deleteUser/:id", deleteUser);
router.delete("/:id", deleteUser);

module.exports = router;
