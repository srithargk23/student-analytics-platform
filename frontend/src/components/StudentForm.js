import { useState } from "react";
import { addStudent } from "../services/api";
import { toast } from "react-toastify";

function StudentForm({ refresh }) {
  const [student, setStudent] = useState({
    name: "",
    age: "",
    course: "",
    marks: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addStudent(student);
      toast.success("Student Added Successfully 🎉");
      refresh();
    } catch {
      toast.error("Error adding student");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded mb-6">
      <div className="grid grid-cols-4 gap-4">

        <input
          name="name"
          placeholder="Name"
          className="border p-2"
          onChange={handleChange}
        />

        <input
          name="age"
          placeholder="Age"
          className="border p-2"
          onChange={handleChange}
        />

        <input
          name="course"
          placeholder="Course"
          className="border p-2"
          onChange={handleChange}
        />

        <input
          name="marks"
          placeholder="Marks"
          className="border p-2"
          onChange={handleChange}
        />

      </div>

      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        Add Student
      </button>
    </form>
  );
}

export default StudentForm;