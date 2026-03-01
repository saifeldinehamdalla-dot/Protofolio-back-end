import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectdb from "./configdb.js";
import projectsRoute from "./routes/project.js";
import skillRoute from "./routes/Skill.js";
import aboutRoute from "./routes/About.js";
import contactRoute from "./routes/Contact.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to database
connectdb();

// Data Routes
// All routes are public
app.use("/api/projects", projectsRoute);
app.use("/api/skills", skillRoute);
app.use("/api/about", aboutRoute);
app.use("/api/contact", contactRoute);

// Health check
app.get("/", (req, res) => {
    res.json({ message: "API IS RUNNING" });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`SERVER RUNNING ON PORT ${PORT}`);
});
