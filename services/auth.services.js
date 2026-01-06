import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

function setUser(user) { // function to return a signed jwt token upon login
    const payload = {
        id: user._id,
        email: user.email,
        name: user.name
    }
    return jwt.sign(payload, JWT_SECRET);
}

function getUser(token) { // function to verify the jwt token
    if (!token) {
        return null;
    }
    return jwt.verify(token, JWT_SECRET);
}

export {
    setUser, 
    getUser
}
