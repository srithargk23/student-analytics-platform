import { useEffect, useState } from "react";
import { getStudents } from "../services/api";

import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";
import AnalyticsChart from "../components/AnalyticsChart";

function Dashboard() {

  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="p-6">

      <StudentForm refresh={fetchStudents} />

      <StudentTable
        students={students}
        refresh={fetchStudents}
      />

      <AnalyticsChart students={students} />

    </div>
  );
}

export default Dashboard;