import User from "../models/User.js";
import { v4 as uuidv4 } from "uuid";
import { setUser } from "../services/auth.services.js";

async function postSignUp(req, res) {
    const { name, email, password } = req.body;
    const result = await User.create({name, email, password});
    return res.json(result);
}

async function postLogin(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({email});
    
    if (!user) {
        return res.status(404).json({"message": "User Not Found"});
    }
    if (user.password != password) {
        return res.json({"message": "Password Incorrect"});
    }

    const sessionId = uuidv4(); // creation of session id with uuid
    setUser(sessionId, user); // setting id to user in map
    res.cookie("uid", sessionId);
    return res.redirect("/todo");
}

export {
    postSignUp,
    postLogin
}
