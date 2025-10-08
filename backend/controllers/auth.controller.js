import { cookieOptions } from "../config/auth.config.js";
import User from "../models/user.model.js";
import { generateToken } from "../utils/tokenGeneration.js";
import {isValidEmail, isValidPassword} from "../utils/validateData.js"

const login_user = async(req, res) => {
  try {
    const {email, password} = req.body;

    if(!email || !password) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    if(!isValidEmail(email)) {
      return res.status(422).json({
        message: 'Invalid email'
      })
    }

    const existingUser = await User.findOne({email});
    if(!existingUser) {
      return res.status(401).json({
        message: 'User not found, please check your credentials again'
      })
    }

    const isPasswordCorrect = await existingUser.comparePassword(password);
    if(!isPasswordCorrect) {
      return res.status(401).json({
        message: 'User not found, please check your credentials again'
      })
    }

    const token = generateToken(existingUser);
    res.cookie("accessToken", token, cookieOptions);

    res.status(200).json({
      user: {_id: existingUser._id, fullName: existingUser.fullName, email: existingUser.email}
    })


  } catch (error) {
    res.status(500).json({
      message: 'Internal Server Error',
    })
    console.error("error in login contoller", error);
  }
}

const register_user = async(req, res) => {
  try {
    const {fullName, email, password} = req.body;

    if(!fullName || !email || !password) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    if(!isValidEmail(email)) {
      return res.status(422).json({
        message: 'Invalid email'
      })
    }

    const existingUser = await User.findOne({email});
    if(existingUser) {
      return res.status(409).json({
        message: 'User already registered, please login'
      })
    }

    const newUser = await User.create({
      fullName,
      email,
      password
    });

    await newUser.save();

    const token = generateToken(newUser);
    res.cookie("accessToken", token, cookieOptions);
    res.status(201).json({
      user: {_id: newUser._id, fullName: newUser.fullName, email: newUser.email}
    })


  } catch (error) {
    res.status(500).json({
      message: 'Internal Server Error',
    })
    console.error("error in register contoller", error);
  }
}

const get_user = async(req, res) => {
  try {
    const user = req.user;
    if(!user) {
      return res.status(401).json({message: 'Unauthorized user'});
    }
    

    res.status(200).json({user: {_id: user._id, fullName: user.fullName, email: user.email}})
  } catch (error) {
    console.error("Error in get_user:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

const logout_user = async(req, res) => {
  res.clearCookie("accessToken", "", cookieOptions);
  return res.status(200).json({message: 'User logged out successfully'});
}

export {login_user, register_user, get_user, logout_user};