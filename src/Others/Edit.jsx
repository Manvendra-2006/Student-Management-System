import React, { useContext, useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { AuthContext } from '../AuthProvider/AuthProvider'
import { Link } from 'react-router-dom'
const Edit = () => {
  const data = useContext(AuthContext)
  console.log(data)
  const {id} = useParams()
  console.log(id)
  const Data = data.find((item)=> item.id === id)  // find particular element return krta hain mtlb vo direct object return krega array nhi kykoi filter aarray return krta hain toh hume isse ohele object main convert krna pdta fir hum uske value oko access kar pate ye lengthy or risky processs ho jata toh hum ab direct object nikal rhe hain find ka use krke
  const [name,setname] = useState(Data.name)
  const [marks,setmarks] = useState(Data.marks)
  const [email,setemail] = useState(Data.email)
  const [course,setcourse] = useState(Data.course)  
 async function editData(event){
  event.preventDefault()
    const url = "http://localhost:3000/students"
    let response = await fetch(url+"/"+id,{
      method:"PUT",
      body:JSON.stringify({name,marks,email,course})
    })
    response = await response.json()
    if(response){
      alert("Data is Edited")
     
    }
  }
  console.log(name)
  return (
    <div>
        <form action="">
          <label htmlFor="">Name</label>
          <input type="text " placeholder=' enter name' value={name} onChange={(event)=>setname(event.target.value)} />
          <label htmlFor="">Marks</label>
          <input type="text" placeholder='enter marks' value={marks}  onChange={(event)=>setmarks(event.target.value)}/>
          <label htmlFor="">course</label>
          <input type="text" placeholder='enter course'value={course}  onChange={(event)=>setcourse(event.target.value)}/>
          <label htmlFor="">email</label>
          <input type="text" placeholder='enter email'  value={email} onChange={(event)=>setemail(event.target.value)} />
          <button onClick={(event)=>editData(event)}>Edit</button>          
        </form>
        <Link to="/DashBoard/StudentList">Go to Student List Page</Link>
    </div>
  )
}

export default Edit