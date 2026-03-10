import { PieChart, Pie, Cell, Tooltip } from "recharts";

function AnalyticsChart({ students }) {

  const data = [
    { name: "Above 80", value: students.filter(s => s.marks > 80).length },
    { name: "60-80", value: students.filter(s => s.marks >= 60 && s.marks <= 80).length },
    { name: "Below 60", value: students.filter(s => s.marks < 60).length },
  ];

  const COLORS = ["#22c55e", "#facc15", "#ef4444"];

  return (
    <div className="bg-white p-4 shadow rounded mt-6">
      <h2 className="text-xl font-bold mb-4">Performance Analytics</h2>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>

        <Tooltip />
      </PieChart>
    </div>
  );
}

export default AnalyticsChart;