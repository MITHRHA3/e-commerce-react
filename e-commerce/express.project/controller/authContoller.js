const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const generateToken = (userId) => {
  return jwt.sign({userId}, JWT_SECRET, {expiresIn: '7d'});
};

const registerUser = async (req, res) => {
    try {
        const {email, password, name} = req.body;
        if (!email || !password || !name) {
            return res.status(400).json({message: "All fields are required"});
        }
        const existingUser = await User.findOne({email});
        if (existingUser) {
            res.status(400).json({message: "User already exists"});
            return;
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({email, password: hashedPassword, name});
        const token = generateToken(user._id);
        res.status(201).json({message: "User created successfully", user, token});
    } catch (err) {
        res.status(400).json({errors: err.message});
    }
};

const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if (!user) {
            res.status(400).json({message: "User not found"});
            return;
        }
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            res.status(400).json({message: "Invalid password"});
            return;
        }
        const token = generateToken(user._id);
        res.status(200).json({message: "Login successful", user, token});
    } catch (err) {
        res.status(400).json({errors: err.message});
    }
};

module.exports = {registerUser, loginUser}