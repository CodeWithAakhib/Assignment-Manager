import express from "express";
import { createAssignment, getAssignments } from "../controllers/assignmentController.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import Assignment from "../models/Assignment.model.js";


const router = express.Router();

router.get('/',(req,res)=>{
    res.render("add-assignment")
})

router.post("/complete/:id", async (req, res) => {
  
  await Assignment.findByIdAndUpdate(req.params.id, {
    status: "completed"
  });

  res.redirect("/dashboard");

});

router.get('/edit/:id',async(req,res)=>{
  const assignment = await Assignment.findById(req.params.id);

  res.render("edit",{
    assignment
  });
})


router.post("/update/:id", async (req,res)=>{
  
  const {title,subject,deadline} = req.body;
  
  await Assignment.findByIdAndUpdate(req.params.id,{
    title,
    subject,
    deadline
});

res.redirect("/dashboard");

});

router.post("/delete/:id", async (req,res)=>{

  console.log(req.params.id);
  

 await Assignment.findByIdAndDelete(req.params.id);


res.redirect("/dashboard");

});


router.post("/create", authMiddleware, createAssignment);

export default router;