import express from "express";
import { 
  loginUser, 
  registerUser, 
  forgotPassword, 
  changePassword,
  getUserProfile,
  updateProfile 
} from "../controllers/UserController.js";

const UserRouter = express.Router();

// auth routes
UserRouter.post("/register", registerUser); // POST /api/users/register
UserRouter.post("/login", loginUser); // POST /api/users/login
UserRouter.post('/forgot-password', forgotPassword); // POST /api/users/forgot-password
UserRouter.post('/change-password', changePassword); // POST /api/users/change-password

// profile routes
UserRouter.get('/profile', getUserProfile); // GET /api/users/profile
UserRouter.put('/profile', updateProfile); // PUT /api/users/profile

export default UserRouter;