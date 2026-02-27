import React from 'react'
import { Link,Outlet } from 'react-router-dom'
const Header = () => {
  return (
    <div style={{display:"flex",justifyContent:"space-around",alignItems:'center',borderBottom:"2px solid black",paddingTop:"2rem",paddingBottom:"1rem"}}>
        <div style={{margin:"0px",padding:"0px"}}>
            <p style={{margin:"0px",padding:"0px"}}>Hi,</p>
            <p style={{margin:"0px",padding:"0px"}}><b>Admin</b></p>
        </div>
        <Link to="/DashBoard/AddStudent">Add Student</Link>
        <Link to="/DashBoard/StudentList">Student List</Link>
        <Outlet/>
        <button>Log Out</button>
    </div>
  )
}

export default Header