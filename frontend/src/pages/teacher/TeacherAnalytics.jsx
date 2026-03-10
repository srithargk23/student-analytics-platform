import { useEffect, useState } from "react"
import API from "../../services/api"
import Layout from "../../components/Layout"

export default function TeacherAnalytics(){

const [data,setData]=useState([])

useEffect(()=>{
 fetchData()
},[])

const fetchData = async ()=>{
 const res = await API.get("/analytics/teacher")
 setData(res.data)
}

return(

<Layout>

<div className="p-8">

<h1 className="text-3xl font-bold mb-6">
Teacher Analytics
</h1>

<table className="w-full bg-white shadow rounded">

<thead className="bg-gray-200">

<tr>
<th className="p-3">Student</th>
<th className="p-3">Article</th>
<th className="p-3">Views</th>
<th className="p-3">Time Spent</th>
</tr>

</thead>

<tbody>

{data.map((row,i)=>(

<tr key={i} className="border-t">

<td className="p-3">{row.student}</td>
<td className="p-3">{row.article}</td>
<td className="p-3">{row.views}</td>
<td className="p-3">{Math.floor(row.duration/1000)} sec</td>

</tr>

))}

</tbody>

</table>

</div>

</Layout>

)

}