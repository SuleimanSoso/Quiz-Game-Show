import express from "express";
import Question from "../models/Question.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const questions = await Question.find();
    res.json(questions);
});

//Add a question (for testing)
router.post("/", async (req, res) => {
    const newQuestion = new Question(req.body);
    await newQuestion.save();
    res.status(201).json(newQuestion);
});

export default router;