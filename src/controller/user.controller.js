const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

const signup = async (req, res) => {
  try {
    const { name, email, userName, age, password } = req.body;
    let user = await userModel.findOne({ email });
    if (user)
      return (
        res.status(400), json({ message: "User Already exists with email" })
      );

    const hashedPassword = await bcrypt.hash(password, 10);
    user = await userModel.create({
      name,
      email,
      userName,
      age,
      password: hashedPassword,
    });

    const token = generateToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      secure: false,
      sameSite: "strict",
    });
    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json({ message: "Signup error" });
  }
};

const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("hi");
    const user = await userModel.findOne({ email });
    if (!user)
      return (
        res.status(400), json({ message: "User does not exists with email" })
      );
    console.log(user);
    const isMatch = await bcrypt.compare(password, userModel.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });
    console.log(user, "ggh");
    const token = generateToken(req.cookie.token);
    console.log("token", token);
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      secure: false,
      sameSite: "strict",
    });
    console.log(user, "hghk");
    return res.status(200).json(token);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = { signup, signin };
