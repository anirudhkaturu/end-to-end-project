import { getUser } from "../services/auth.services.js";

function restrictLogin(req, res, next) {
    const token = req.cookies?.uid;
    if (!token) {
        return res.redirect("/");
    }

    const user = getUser(token);
    if (!user) {
        return res.redirect("/");
    }

    req.user = user;
    next();
}

export default restrictLogin;
