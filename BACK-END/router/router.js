
import express from "express";
import {
  register,
  login,
  getAllUsers,
  updateUser,
  deleteUser,
} from "../controler/authControler.js";
import { verifyAdmin, verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/users", verifyToken, verifyAdmin, getAllUsers);

router.patch("/users/:id", verifyToken, verifyAdmin, updateUser);

router.delete("/users/:id", verifyToken, verifyAdmin, deleteUser);



export default router;
