import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import API from "../../services/api"

import Layout from "../../components/Layout"

export default function Articles(){

const [articles,setArticles]=useState([])
const [search,setSearch]=useState("")
const [category,setCategory]=useState("")

useEffect(()=>{
 fetchArticles()
},[])

const fetchArticles = async ()=>{
 const res = await API.get("/articles")
 setArticles(res.data)
}

const filtered = articles.filter(a =>
 a.title.toLowerCase().includes(search.toLowerCase()) &&
 (category ? a.category === category : true)
)

return(

<Layout>
    <div className="p-8 bg-gray-100 min-h-screen">

<h1 className="text-3xl font-bold mb-6">
Articles
</h1>

<div className="flex gap-4 mb-6">

<input
placeholder="Search articles..."
className="border p-2"
onChange={(e)=>setSearch(e.target.value)}
/>

<select
className="border p-2"
onChange={(e)=>setCategory(e.target.value)}
>

<option value="">All Categories</option>
<option value="Science">Science</option>
<option value="Math">Math</option>
<option value="English">English</option>

</select>

</div>

<div className="grid grid-cols-3 gap-6">

{filtered.map(article=>(
<div key={article._id} className="bg-white p-4 shadow rounded">

<h2 className="font-bold text-lg">
{article.title}
</h2>

<p className="text-sm text-gray-500">
{article.category}
</p>

<Link
to={`/student/article/${article._id}`}
className="text-blue-500 mt-2 block"
>
Read Article
</Link>

</div>
))}

</div>

</div>
</Layout>

)

}