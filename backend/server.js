import cookieParser from 'cookie-parser';
import express, { urlencoded } from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import authRoutes from "./routes/auth.routes.js"
import cors from 'cors';

const app = express()
dotenv.config();


app.use(express.json({limit: '5mb'}))
app.use(express.urlencoded({extended: true}))
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'DELETE', 'PUT'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(cookieParser())
app.use('/auth', authRoutes);

connectDB();

app.listen(3000, () => {
  console.log("Backend started at http://localhost:3000")
})
