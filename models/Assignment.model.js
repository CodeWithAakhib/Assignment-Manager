import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  title: String,
  description: String,
  deadline: Date,
  subject:String,
  status:{
      type:String,
      default:"pending"
  },
  studentId: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  }]
});

export default mongoose.model("Assignment", assignmentSchema);