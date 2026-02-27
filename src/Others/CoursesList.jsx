import React from 'react'

const CoursesList = ({data}) => {
     const BCAData = data.filter((item)=> item.course === "BCA")    
    const MCAData = data.filter((item)=> item.course === "MCA")
    const BtechData = data.filter((item)=>item.course === "BTech")
    const MBAData = data.filter((item)=>item.course === "MBA")
    const BBAData = data.filter((item)=> item.course === "BBA")  
    const uniqueCourse = new Set(data.map((item)=>item.course))
  return (
    <div>
        <table>
            <tr>
                <th>Courses</th>
                <th>Total No. of Students</th>
            </tr>
            <tr>
                <td>BCA</td>
                <td>{BCAData.length}</td>
            </tr>
            <tr>
                <td>MCA</td>
                <td>{MCAData.length}</td>
            </tr>
            <tr>
                <td>BTech</td>
                <td>{BtechData.length}</td>
            </tr>
            <tr>
                <td>MBA</td>
                <td>{MBAData.length}</td>
            </tr>
            <tr>
                <td>BBA</td>
                <td>{BBAData.length}</td>
            </tr>
        </table>
    </div>
  )
}
export default CoursesList