import express from "express"
import {login_user, register_user, get_user, logout_user} from "../controllers/auth.controller.js"
import { authMiddleWare } from "../middleware/auth.middleware.js";
const router = express.Router();


router.post('/login', login_user);
router.post('/register', register_user);
router.get('/currentUser', authMiddleWare, get_user);
router.get('/logout', authMiddleWare, logout_user)

export default router;