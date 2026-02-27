import React from "react";
import Header from "../Others/Header";
import { Link } from "react-router-dom";
import Edit from "../Others/Edit";
const StudentList = ({ Data }) => {
    async function DeleteStudent(id){
      console.log(id)
        const url = "http://localhost:3000/students"
        let response = await fetch(url + "/" +id ,{
          method:"delete"
        })
        response = await  response.json()
        console.log(response)
          if(response){
            alert("Student is Deleted")
          }
    }
    function EditStudentData(id,item){
console.log(id);       
    }
  return (
    <div>
      <Header />
      <h1>Student List Page</h1>
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Marks</th>
            <th>Email</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {Data &&
            Data.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.course}</td>
                <td>{item.marks}</td>
                <td>{item.email}</td>
                <td>
                <Link to={"/DashBoard/StudentList/Edit/"+ item.id} onClick={()=>EditStudentData(item.id,item)} >Edit</Link>
                </td>
                <td>
                  <button onClick={()=>DeleteStudent(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;