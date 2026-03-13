import Student from "../models/Student.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const register = async (req, res) => {
  try {
    const { name, email, password, studentId } = req.body;

    console.log(req.body);
    
    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({
      name,
      email,
      studentId,
      password: hashedPassword
    });


    

    await student.save();

    // res.json({ message: "Student registered successfully" });

    const token = jwt.sign({ id: student._id }, "secretkey");

    res.cookie("token", token, {
      httpOnly: true,
    });
    res.redirect("/dashboard");



  } catch (error) {
    res.status(500).json(error);
  }

};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    
    

    const student = await Student.findOne({ email });

    if (!student) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, student.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: student._id }, "secretkey");

    res.cookie("token", token, {
      httpOnly: true,
    });
    res.redirect("/dashboard");



  } catch (error) {
    res.status(500).json(error);
  }
};