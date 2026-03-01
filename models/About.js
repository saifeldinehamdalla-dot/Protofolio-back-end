import mongoose from "mongoose";

const AboutSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

const About = mongoose.model("about", AboutSchema);
export default About;