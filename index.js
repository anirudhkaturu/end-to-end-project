import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
// database connection
import connectDb from "./configdb.js";
// static router
import staticRouter from "./routes/static.route.js";
// auth router
import authRouter from "./routes/auth.route.js";
// todo router
import todoApiRouter from "./routes/api.todo.route.js";
// auth middleware
import restrictLogin from "./middlewares/auth.middlewares.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT;

// middlware section
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // setting up cookie-parser to work with cookies

// view engine
app.set("view engine", "ejs");
// setting views folder
app.set("views", "./views");

app.use("/", staticRouter);
// auth routes
app.use("/auth", authRouter);
// todo api routes
app.use("/api/todo", restrictLogin, todoApiRouter);

connectDb(process.env.MONGODB_URI).then(() => {
    console.log("MongoDB Successfully Connected");
    app.listen(PORT, () => {
        console.log(`Server has starterd on: http://localhost:${PORT}`);
    });
}).catch(err => {
    console.log("Error: ", err);
});
