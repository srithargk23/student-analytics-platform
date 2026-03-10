import { deleteStudent } from "../services/api";
import { toast } from "react-toastify";

function StudentTable({ students, refresh }) {

  const remove = async (id) => {
    await deleteStudent(id);
    toast.success("Student Deleted");
    refresh();
  };

  return (
    <table className="w-full bg-white shadow rounded">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-2">Name</th>
          <th>Age</th>
          <th>Course</th>
          <th>Marks</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {students.map((s) => (
          <tr key={s._id} className="text-center border-t">
            <td>{s.name}</td>
            <td>{s.age}</td>
            <td>{s.course}</td>
            <td>{s.marks}</td>

            <td>
              <button
                onClick={() => remove(s._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;