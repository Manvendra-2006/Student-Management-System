import React from 'react'
import Header from '../Others/Header'
import TotalNoStudent from '../Others/TotalNoStudent'
import CoursesList from '../Others/CoursesList'
const DashBoard = ({Data,setuser}) => {
  return (
    <div>
         <Header setuser={setuser} />
      <TotalNoStudent data={Data}/>
      <CoursesList data={Data}/>
    
    </div>
  )
}

export default DashBoard