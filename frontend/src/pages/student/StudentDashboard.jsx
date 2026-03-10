import { useEffect, useState } from "react"
import API from "../../services/api"

import { Pie } from "react-chartjs-2"

import Layout from "../../components/Layout"

import {
 Chart as ChartJS,
 ArcElement,
 Tooltip,
 Legend
} from "chart.js"

ChartJS.register(
 ArcElement,
 Tooltip,
 Legend
)

export default function StudentDashboard(){

const [data,setData]=useState([])

useEffect(()=>{
 fetchAnalytics()
},[])

const fetchAnalytics = async ()=>{

 try{

  const res = await API.get("/analytics/student")

  // convert ms → seconds
  const formatted = res.data.map(item => ({
   ...item,
   timeSpent: Math.floor(item.timeSpent / 1000)
  }))

  setData(formatted)

 }catch(err){
  console.log(err)
 }

}

const chartData={

labels:data.map(d=>d.category),

datasets:[
{
 label:"Time Spent (seconds)",
 data:data.map(d=>d.timeSpent),
 backgroundColor:[
 "#3b82f6",
 "#22c55e",
 "#f97316",
 "#a855f7",
 "#ef4444"
 ]
}
]

}

return(

<Layout>

<div className="p-8 bg-gray-100 min-h-screen">

<h1 className="text-3xl font-bold mb-6">
Student Dashboard
</h1>

<div className="bg-white p-6 shadow rounded w-1/2">

<h2 className="mb-4 font-semibold">
Reading Time per Category
</h2>

{data.length === 0 ? (
<p>No analytics data yet</p>
) : (
<Pie data={chartData}/>
)}

</div>

</div>

</Layout>

)

}