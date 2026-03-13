import express from "express";
const router = express.Router();
import { authMiddleware } from "../middleware/auth.middleware.js";


router.get("/", authMiddleware, async(req, res) => {
    const student = await req.student.populate("Assignment")    
    res.render("dashboard", {student });

});



export default router