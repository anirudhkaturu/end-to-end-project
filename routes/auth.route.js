import { Router } from "express";
import { postSignUp, postLogin } from "../controllers/auth.contorllers.js";

const router = new Router();

router.post("/signup", postSignUp);
router.post("/login", postLogin);

export default router;
