import mongoose, { trusted } from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  department: {
    type: String,
    required: true
  },
  
  Roll_Number:{
    type: String,
    required: true
  },

  Semester:{
    type: String,
    required: true
  },

  CGPA:{
    type: String,
    required: true
  },

  Phone_Number:{
    type: String,
    required: true
  }

});

const Student = mongoose.model(
  "Student",
  studentSchema
);

export default Student;