import feedbackModel from '../models/feedbackModel.js';

// Controller to handle adding feedback
const addFeedback = async (req, res) => {
  
        const { name, email, rating, feedback } = req.body;

        if (!name || !email || !rating || !feedback) {
            return res.json({ success: false, message: "All fields are required" });
        }

        const newFeedback = new feedbackModel({
            name:req.body.name,
            email:req.body.email,
            rating:req.body.rating,
            feedback:req.body.feedback,
        });
        try {
            
        await newFeedback.save();
        res.json({ success: true, message: "Feedback added successfully" });
        
        } catch (error) {
            console.error("Error adding feedback:", error);
            res.json({ success: false, message: "Error adding feedback" });
    }
};

// Controller to list all feedbacks
const listFeedbacks = async (req, res) => {
    try {
        const feedback = await feedbackModel.find(); // Retrieve all feedbacks from the database
        res.json({ success: true, data:feedback });
    } catch (error) {
        console.error("Error fetching feedbacks:", error);
        res.json({ success: false, message: "Error fetching feedbacks" });
    }
};

const removefeedback = async (req,res) => {
    try {
                
        await feedbackModel.findByIdAndDelete(req.body.name);
        res.json({success:true,message:"Feedback Removed"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

export { addFeedback, listFeedbacks ,removefeedback};