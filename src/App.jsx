import React, { useContext, useState } from 'react'
import DashBoard from './Components/DashBoard'
import AddStudent from './Components/AddStudent'
import StudentList from './Components/StudentList'
import { AuthContext } from './AuthProvider/AuthProvider'
import Login from './Auth/Login'
import Edit from './Others/Edit'
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
const App = () => {
  const authData = useContext(AuthContext)
  console.log(authData)
  const [user, setuser] = useState('')
  function Handle(email,password){
      if(email=="admin@me.com" && password=="123"){
        setuser('admin')
      }
      else{
        alert("Invalid Credentials")
      }
  }
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={!user ? < Login Data = {Handle}/> : <Navigate to="/DashBoard" />} />
          <Route path="/DashBoard" element={<DashBoard  Data={authData}/>} />
          <Route path="/DashBoard/StudentList" element={<StudentList Data={authData} />} />
          <Route path="/DashBoard/AddStudent" element={<AddStudent Data={authData}/>}/>
          <Route path="/DashBoard/StudentList/Edit/:id" element={<Edit/>}/>
        </Routes>
        <Outlet />
      </BrowserRouter>
    </div>
  )
}

export default App