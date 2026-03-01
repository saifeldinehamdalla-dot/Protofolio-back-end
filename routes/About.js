import express from "express";
import About from "../models/About.js";

const router = express.Router();

// GET all about info
router.get("/", async (req, res) => {
    try {
        const about = await About.find().sort({ updatedAt: -1 });
        res.json(about);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET single about info
router.get("/:id", async (req, res) => {
    try {
        const about = await About.findById(req.params.id);
        if (!about) {
            return res.status(404).json({ error: "About not found" });
        }
        res.json(about);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST new about
router.post("/", async (req, res) => {
    try {
        const { title, content } = req.body;
        
        if (!title || !content) {
            return res.status(400).json({ error: "Title and content are required" });
        }
        
        const newAbout = new About(req.body);
        const savedAbout = await newAbout.save();
        res.status(201).json(savedAbout);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE about
router.put("/:id", async (req, res) => {
    try {
        const updatedAbout = await About.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedAbout) {
            return res.status(404).json({ error: "About not found" });
        }

        res.json(updatedAbout);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE about
router.delete("/:id", async (req, res) => {
    try {
        const deletedAbout = await About.findByIdAndDelete(req.params.id);
        if (!deletedAbout) {
            return res.status(404).json({ error: "About not found" });
        }
        res.json({ message: "About deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;