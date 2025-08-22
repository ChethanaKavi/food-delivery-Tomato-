import express from 'express'
import authMiddleware from "../midleware/auth.js";
import { addFeedback, listFeedbacks } from '../controllers/feedbackController.js'


const feedbackRouter = express.Router();

// Route to submit feedback
feedbackRouter.post("/add",authMiddleware, addFeedback);

// Route to list all feedback
feedbackRouter.get("/list", listFeedbacks);

export default feedbackRouter;