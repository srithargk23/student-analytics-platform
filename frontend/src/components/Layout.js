import { Link } from "react-router-dom"

export default function Layout({ children }){

const role = localStorage.getItem("role")

const logout = () => {
  localStorage.removeItem("token")
  localStorage.removeItem("role")
  window.location = "/"
}

return(

<div className="flex min-h-screen bg-gray-100">

{/* Sidebar */}

<div className="w-64 bg-black text-white p-6 flex flex-col justify-between">

<div>

<h2 className="text-2xl font-bold mb-8">
Student Analytics
</h2>

<nav className="space-y-4">

{/* Teacher Links */}
{role === "teacher" && (
<>
<Link
to="/teacher/dashboard"
className="block hover:text-gray-300"
>
Teacher Dashboard
</Link>

<Link
to="/teacher/create"
className="block hover:text-gray-300"
>
Create Article
</Link>

<hr className="border-gray-600"/>
</>
)}

{/* Student Links */}

<Link
to="/student/articles"
className="block hover:text-gray-300"
>
Articles
</Link>

<Link
to="/student/dashboard"
className="block hover:text-gray-300"
>
Student Dashboard
</Link>

</nav>

</div>

{/* Logout Button */}

<button
onClick={logout}
className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
>
Logout
</button>

</div>

{/* Main Content */}

<div className="flex-1 p-8">

{children}

</div>

</div>

)

}