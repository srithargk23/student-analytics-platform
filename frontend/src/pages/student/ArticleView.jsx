import { useEffect, useState, useRef } from "react"
import { useParams } from "react-router-dom"
import API from "../../services/api"
import Layout from "../../components/Layout"

export default function ArticleView(){

const { id } = useParams()

const [article,setArticle] = useState(null)
const [note,setNote] = useState("")

const startTime = useRef(Date.now())

useEffect(()=>{

 fetchArticle()

 return ()=>{
  trackTime()
 }

},[])

const fetchArticle = async ()=>{

 try{

  const res = await API.get(`/articles/${id}`)
  setArticle(res.data)

  // Track article view
  await API.post("/tracking",{
   articleId:id
  })

 }catch(err){
  console.error("ARTICLE FETCH ERROR:",err)
 }

}

const trackTime = async ()=>{

 try{

  const duration = Date.now() - startTime.current

  if(!duration || duration < 1000) return

  await API.post("/tracking",{
   articleId:id,
   duration
  })

 }catch(err){
  console.log("TRACK TIME ERROR",err)
 }

}

const saveHighlight = async (text)=>{

 try{

  await API.post("/student/highlights",{
   articleId:id,
   text
  })

  alert("Highlight saved")

 }catch(err){
  console.log(err)
 }

}

const handleHighlight = ()=>{

 const selected = window.getSelection().toString()

 if(selected){
  saveHighlight(selected)
 }

}

if(!article) return <p className="p-10">Loading...</p>

return(

<Layout>

<div
className="p-8 bg-gray-100 min-h-screen"
onMouseUp={handleHighlight}
>

<h1 className="text-3xl font-bold mb-4">
{article.title}
</h1>

<p className="text-gray-500 mb-6">
Category: {article.category}
</p>

<div className="space-y-6 bg-white p-6 rounded shadow">

{article.contentBlocks?.map((block,i)=>{

 if(block.type==="text"){
  return <p key={i}>{block.value}</p>
 }

 if(block.type==="image"){
  return <img key={i} src={block.value} alt="" className="max-w-full"/>
 }

 if(block.type==="video"){
  return (
   <iframe
    key={i}
    width="560"
    height="315"
    src={block.value}
    title="video"
    allowFullScreen
   />
  )
 }

})}

</div>

<div className="mt-8">

<h2 className="font-bold mb-2">
Add Note
</h2>

<textarea
className="border w-full p-2"
onChange={(e)=>setNote(e.target.value)}
/>

<button
className="bg-blue-600 text-white px-4 py-2 mt-2"
onClick={()=>saveHighlight(note)}
>
Save Note
</button>

</div>

</div>

</Layout>

)

}