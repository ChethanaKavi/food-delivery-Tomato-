import express from 'express'
import { addFood,listFood,removefood } from '../controllers/foodController.js'
import multer from 'multer'

const foodRouter = express.Router();

//Image Storage Engine
const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        return cb(null, `${Date.now()}_${file.originalname}`); // filename is unique
    }
});



const upload = multer ({storage:storage})

//send to the data to the server ex:form data
foodRouter.post("/add",upload.single("image"),addFood)
foodRouter.get("/list",listFood)
foodRouter.post("/remove",removefood);



export default foodRouter;
