import { useState } from "react"
import API from "../../services/api"
import Layout from "../../components/Layout"

export default function CreateArticle(){

const [title,setTitle]=useState("")
const [category,setCategory]=useState("")
const [blocks,setBlocks]=useState([])

const addBlock=(type)=>{
 setBlocks([...blocks,{type,value:""}])
}

const updateBlock=(index,value)=>{
 const newBlocks=[...blocks]
 newBlocks[index].value=value
 setBlocks(newBlocks)
}

const handleSubmit=async(e)=>{
 e.preventDefault()

 if(!title || !category){
  alert("Title and Category are required")
  return
 }

 try{

 const res = await API.post("/articles",{
  title,
  category,
  contentBlocks:blocks
 })

 console.log(res.data)

 alert("Article Created Successfully")

 setTitle("")
 setCategory("")
 setBlocks([])

 }catch(err){

 console.log(err.response?.data || err.message)
 alert("Error creating article")

 }

}

return(

<Layout>
    <div className="p-8 bg-gray-100 min-h-screen">

<h1 className="text-3xl font-bold mb-6">
Create Article
</h1>

<form
onSubmit={handleSubmit}
className="bg-white p-6 rounded shadow space-y-4"
>

<input
value={title}
placeholder="Title"
className="border p-2 w-full"
onChange={(e)=>setTitle(e.target.value)}
/>

<select
value={category}
className="border p-2 w-full"
onChange={(e)=>setCategory(e.target.value)}
>

<option value="">Select Category</option>
<option value="Science">Science</option>
<option value="Math">Math</option>
<option value="English">English</option>

</select>

<div className="flex gap-4">

<button
type="button"
onClick={()=>addBlock("text")}
className="bg-blue-500 text-white px-4 py-2 rounded"
>
Add Text
</button>

<button
type="button"
onClick={()=>addBlock("image")}
className="bg-green-500 text-white px-4 py-2 rounded"
>
Add Image
</button>

<button
type="button"
onClick={()=>addBlock("video")}
className="bg-purple-500 text-white px-4 py-2 rounded"
>
Add Video
</button>

</div>

{blocks.map((block,index)=>(

<div key={index} className="space-y-2">

<p className="font-semibold capitalize">
{block.type}
</p>

<textarea
value={block.value}
className="border p-2 w-full"
placeholder={`Enter ${block.type}`}
onChange={(e)=>updateBlock(index,e.target.value)}
/>

</div>

))}

<button
className="bg-black text-white px-6 py-2 rounded"
>
Publish Article
</button>

</form>

</div>
</Layout>

)

}