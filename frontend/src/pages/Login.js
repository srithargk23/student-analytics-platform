import { useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../services/api"
import { toast } from "react-toastify"

export default function Login(){

const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const navigate = useNavigate()

const handleLogin = async(e)=>{
e.preventDefault()

try{

const res = await API.post("/auth/login",{email,password})

localStorage.setItem("token",res.data.token)
localStorage.setItem("role",res.data.role)

toast.success("Login successful")

if(res.data.role==="teacher"){
 navigate("/teacher/dashboard")
}else{
 navigate("/student/dashboard")
}

}catch(err){
 toast.error("Invalid credentials")
}

}

return(

<div className="h-screen flex items-center justify-center bg-gray-100">

<form onSubmit={handleLogin} className="bg-white p-8 rounded shadow w-96">

<h2 className="text-2xl font-bold mb-6">Login</h2>

<input
placeholder="Email"
className="border p-2 w-full mb-4"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="border p-2 w-full mb-4"
onChange={(e)=>setPassword(e.target.value)}
/>

<button className="bg-blue-600 text-white w-full p-2 rounded">
Login
</button>

<p className="mt-4 text-center">
  Don't have an account? 
  <a 
    href="/register"
    className="text-blue-600 font-semibold ml-1 hover:underline"
  >
    Register
  </a>
</p>

</form>

</div>

)

}