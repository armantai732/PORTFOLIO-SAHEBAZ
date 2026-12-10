
import express from "express";
import {
  register,
  login,
} from "../controler/authControler.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);


export default router;
