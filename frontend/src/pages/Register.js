import { useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../services/api"
import { toast } from "react-toastify"

export default function Register(){

const [name,setName]=useState("")
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const [role,setRole]=useState("student")

const navigate = useNavigate()

const handleRegister = async(e)=>{
e.preventDefault()

try{

await API.post("/auth/register",{
 name,
 email,
 password,
 role
})

toast.success("Registered successfully")
navigate("/")

}catch(err){
 toast.error("Registration failed")
}

}

return(

<div className="h-screen flex items-center justify-center bg-gray-100">

<form onSubmit={handleRegister} className="bg-white p-8 rounded shadow w-96">

<h2 className="text-2xl font-bold mb-6">Register</h2>

<input
placeholder="Name"
className="border p-2 w-full mb-4"
onChange={(e)=>setName(e.target.value)}
/>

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

<select
className="border p-2 w-full mb-4"
onChange={(e)=>setRole(e.target.value)}
>
<option value="student">Student</option>
<option value="teacher">Teacher</option>
</select>

<button className="bg-green-600 text-white w-full p-2 rounded">
Register
</button>

</form>

</div>

)

}