import {BrowserRouter,Routes,Route} from "react-router-dom"

import Login from "./pages/Login"
import Register from "./pages/Register"
import TeacherDashboard from "./pages/teacher/TeacherDashboard"

import CreateArticle from "./pages/teacher/CreateArticle"

import Articles from "./pages/student/Articles"
import ArticleView from "./pages/student/ArticleView"
import StudentDashboard from "./pages/student/StudentDashboard"

import ProtectedRoute from "./utils/ProtectedRoute"
import {ToastContainer} from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>

<Route
 path="/teacher/dashboard"
 element={
  <ProtectedRoute>
   <TeacherDashboard/>
  </ProtectedRoute>
 }
/>
<Route
 path="/teacher/create"
 element={
  <ProtectedRoute>
   <CreateArticle/>
  </ProtectedRoute>
 }
/>

<Route
 path="/student/articles"
 element={
  <ProtectedRoute>
   <Articles/>
  </ProtectedRoute>
 }
/>

<Route
 path="/student/article/:id"
 element={
  <ProtectedRoute>
   <ArticleView/>
  </ProtectedRoute>
 }
/>

<Route
 path="/student/dashboard"
 element={
  <ProtectedRoute>
   <StudentDashboard/>
  </ProtectedRoute>
 }
/>

</Routes>

<ToastContainer/>

</BrowserRouter>

)

}

export default App