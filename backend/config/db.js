import mongoose from "mongoose";

const connectDB = async() => {
  try {
    const connection = await mongoose.connect(process.env.MONGOURI);
    console.log("Mongodb connection successful")
  } catch (error) {
    console.error('Server error in db.js', error);
    exit(1);
  }
}

export default connectDB;