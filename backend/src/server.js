import express from "express";
import tasksRoute from "./routes/tasksRouters.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express () ;

//middleware
app.use(express.json());
if (process.env.NODE_ENV !== "production") {
    app.use(cors({ origin: "http://localhost:5173" }));
  }

app.use("/api/tasks", tasksRoute);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log('Server bắt đầu chạy ở cổng ${PORT}');
    });
})



