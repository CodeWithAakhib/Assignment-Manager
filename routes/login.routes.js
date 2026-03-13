import express from "express";
import { register, login } from "../controllers/authController.js";
const router = express.Router();


router.get("/", (req, res) => {
  res.render("login");
});

router.get('/signup',(req,res)=>{
  res.render("register")
})


router.get('/add-assignment',(req,res)=>{
    res.render("add-assignment")
})




router.post('/login',login)
router.post('/register',register)



export default router