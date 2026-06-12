import db from "../models/index.js";
const { User } = db;

// for creating user
export const createUserController = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(404).json({
        message: "Name and email are required",
      });
    }
    const user = await User.create({
      name,
      email,
    });
    return res.status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (err) {
    console.log("Internal Error:", err);
    return res.status(404).json({
      message: "Interval server error",
    });
  }
};

// for getting user
export const getAllUser = async (req, res) => {
  try {
    const allUsers = await User.find({});
    return res.status(200).json({
      message: "Users fetched successfully",
      allUsers,
    });
  } catch (err) {
    console.log("Internal Error:", err);
    return res.status(404).json({
      message: "Interval server error",
    });
  }
};
