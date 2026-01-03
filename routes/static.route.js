import { Router } from "express";
import { homePage, signupPage, loginPage, todoPage } from "../controllers/static.controllers.js";
import restrictLogin from "../middlewares/auth.middlewares.js";

const router = new Router();

router.get("/", homePage);
router.get("/signup", signupPage);
router.get("/login", loginPage);
router.get("/todo", restrictLogin, todoPage);

export default router;
