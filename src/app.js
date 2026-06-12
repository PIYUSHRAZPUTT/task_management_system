import express from "express";
import userRoutes from "../routes/user.route.js";
import projectRoutes from "../routes/project.route.js";
import taskRoutes from "../routes/task.route.js";
const app = express();

app.use(express.json());

app.use("/user", userRoutes);
app.use("/project", projectRoutes);
app.use("/task", taskRoutes);

export default app;
