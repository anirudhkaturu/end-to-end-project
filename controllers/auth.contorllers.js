import User from "../models/User.js";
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

    const token = setUser(user); 
    res.cookie("uid", token);
    return res.redirect("/todo");
}

export {
    postSignUp,
    postLogin
}
