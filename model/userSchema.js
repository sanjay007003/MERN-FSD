const mongoose = require("mongoose");

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9\s]).{8,}$/;

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [EMAIL_REGEX, "Please enter a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters long"],
      match: [
        PASSWORD_REGEX,
        "Password must be at least 8 characters and include uppercase, lowercase, and a special character",
      ],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      validate: {
        validator(value) {
          return typeof value === "number" && !Number.isNaN(value) && value > 18;
        },
        message: "Age must be greater than 18",
      },
    },
    role: {
      type: String,
      required: [true, "Role is required"],
      default: "USER",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
