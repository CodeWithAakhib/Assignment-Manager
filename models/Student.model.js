import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true
  },
  studentId: {
    type: String,
    unique: true
  },
  password:String,
  Assignment: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assignment"
    }]
});

export default mongoose.model("Student", studentSchema);