import express from "express";
import Skill from "../models/Skill.js";

const router = express.Router();

// GET all skills
router.get("/", async (req, res) => {
    try {
        const skills = await Skill.find().sort({ createdAt: -1 });
        res.json(skills);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET single skill
router.get("/:id", async (req, res) => {
    try {
        const skill = await Skill.findById(req.params.id);
        if (!skill) {
            return res.status(404).json({ error: "Skill not found" });
        }
        res.json(skill);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST new skill
router.post("/", async (req, res) => {
    try {
        const { name, level } = req.body;
        
        if (!name || level === undefined) {
            return res.status(400).json({ error: "Name and level are required" });
        }
        
        const newSkill = new Skill(req.body);
        const savedSkill = await newSkill.save();
        res.status(201).json(savedSkill);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE skill
router.put("/:id", async (req, res) => {
    try {
        const updatedSkill = await Skill.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedSkill) {
            return res.status(404).json({ error: "Skill not found" });
        }
        res.json(updatedSkill);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE skill
router.delete("/:id", async (req, res) => {
    try {
        const deletedSkill = await Skill.findByIdAndDelete(req.params.id);
        if (!deletedSkill) {
            return res.status(404).json({ error: "Skill not found" });
        }
        res.json({ message: "Skill deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;