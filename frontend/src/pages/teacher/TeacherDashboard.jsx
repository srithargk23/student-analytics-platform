import { Bar, Pie, Line } from "react-chartjs-2"

import Layout from "../../components/Layout"

import {
 Chart as ChartJS,
 CategoryScale,
 LinearScale,
 BarElement,
 ArcElement,
 LineElement,
 PointElement,
 Tooltip,
 Legend
} from "chart.js"

ChartJS.register(
 CategoryScale,
 LinearScale,
 BarElement,
 ArcElement,
 LineElement,
 PointElement,
 Tooltip,
 Legend
)

export default function TeacherDashboard(){

const barData={
 labels:["Article1","Article2","Article3"],
 datasets:[{
  label:"Views",
  data:[30,12,20],
  backgroundColor:"#3b82f6"
 }]
}

const pieData={
 labels:["Science","Math","English"],
 datasets:[{
  data:[10,5,8],
  backgroundColor:["#22c55e","#3b82f6","#f97316"]
 }]
}

const lineData={
 labels:["Mon","Tue","Wed","Thu","Fri"],
 datasets:[{
  label:"Engagement",
  data:[5,10,7,14,20],
  borderColor:"#3b82f6"
 }]
}

return(

<Layout>
    <div>
        <div className="p-8 bg-gray-100 min-h-screen">

<h1 className="text-3xl font-bold mb-8">Teacher Dashboard</h1>

<div className="grid grid-cols-1 md:grid-cols-2 gap-8">

<div className="bg-white p-6 rounded-lg shadow">
<h2 className="mb-4 font-semibold">Articles vs Views</h2>
<Bar data={barData}/>
</div>

<div className="bg-white p-6 rounded-lg shadow">
<h2 className="mb-4 font-semibold">Category Distribution</h2>
<Pie data={pieData}/>
</div>

</div>

<div className="bg-white p-6 rounded-lg shadow mt-8">

<h2 className="mb-4 font-semibold">Daily Engagement</h2>

<Line data={lineData}/>

</div>

</div>
    </div>
</Layout>

)

}