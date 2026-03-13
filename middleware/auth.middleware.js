import jwt from "jsonwebtoken";
import Student from "../models/Student.model.js";

export const authMiddleware = async (req, res, next) => {

  try {

    const token = req.cookies.token;    

    if (!token) {
      return res.redirect("/");
    }

    const decoded = jwt.verify(token, "secretkey");

    const student = await Student.findById(decoded.id);
   

    if (!student) {
      return res.redirect("/");
    }

    req.student = student;

    next();

  } catch (error) {

    res.redirect("/");

  }

};