import { getUser } from "../services/auth.services.js";

async function restrictLogin(req, res, next) {
    const userUid = req.cookies?.uid;

    if (!userUid) {
        return res.redirect("/");
    }
    const user = getUser(userUid);
    if (!user) {
        return res.redirect("/signup");
    }
    req.user = user;
    next();
}

export default restrictLogin;
