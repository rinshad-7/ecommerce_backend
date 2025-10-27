import express from "express";
import dotenv from "dotenv";
import session from "express-session";
import MongoStore from "connect-mongo";
import publicRouter from "./router/public.js";
import adminRouter from "./router/adminrouter.js";
import userRouter from "./router/userrouter.js";
import { connectDb } from "./database/db.js";

dotenv.config();
connectDb();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use(session({
  secret: process.env.SECRET_KEY,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: "sessions",
  }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 24,
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  },
}));

app.use("/admin", adminRouter);
app.use("/", userRouter);
app.use("/", publicRouter);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
