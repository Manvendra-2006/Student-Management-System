import React, { useState } from 'react'

const Form = () => {
    const [name,setname] = useState('')
    const [email,setemail] = useState('')
    const [courses,setcourses] = useState('')
    const [marks,setmarks] = useState('')
    function handleSubmit(event){
        event.preventDefault()
        console.log(email, name, marks, courses)
           setcourses('')
        setemail('')
        setname('')
        setmarks('')
    }
 
  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center",marginTop:"2rem"}} >
        <div style={{height:"500px",width:"500px",border:"2px solid black",padding:"1rem",display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}} >
        <h1>Add Student</h1>
        <form  onSubmit={(event)=>handleSubmit(event)} method='post'>
            <label>Name</label>
            <input onChange={(event)=>setname(event.target.value)} type="text" placeholder='Enter Name' name='name' />
            <br />
            <br />
                        <label>Email</label>
            <input onChange={(event)=>setemail(event.target.value)} type="email" placeholder='Enter Email' name='email' />
            <br />
            <br />
                        <label>Courses</label>
            <select  onChange={(event)=>setcourses(event.target.value)} name="courses" id="courses">
                <option value="BCA">BCA</option>
                <option value="B.Tech">B.Tech</option>
                <option value="M.Tech">M.Tech</option>
                <option value="BBA">BBA</option>
                <option value="BSC">BSC</option>
            </select>
            <br />
            <br />
                        <label>Marks</label>
            <input onChange={(event)=>setmarks(event.target.value)} type="text" placeholder='Enter Marks' name="marks" />
            <br />
            <br />
            <button type='submit'>Add Student</button>
        </form>
        </div>
    </div>
  )
}

export default Form