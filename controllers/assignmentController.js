import Assignment from "../models/Assignment.model.js";

export const createAssignment = async (req, res) => {
    const student = req.student

  try {
     const { title, subject, due, details } = req.body;
  
     

    const assignment = new Assignment({
      title,
      subject,
      description: details,
      deadline: due,
      studentId: student._id  
    });

    await assignment.save();

     student.Assignment.push(assignment._id)
     await student.save()

    res.redirect('/dashboard')

  } catch (error) {
    res.status(500).json(error);
  }

  

  
};

export const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find().populate("studentId");

    res.json(assignments);

  } catch (error) {
    res.status(500).json(error);
  }
};