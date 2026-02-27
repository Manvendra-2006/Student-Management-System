import React from 'react'

const TotalNoStudent = ({data}) => {
    console.log(data.length)
   
    const uniqueCourse = new Set(data.map((item)=>item.course)) // new Set unique value ko bas enter krta hain
    // new is javaScript constructor which make new copy // Set is always use with 'new' 
    console.log(uniqueCourse)  // .size property map, aur set ki hoti hain
    const Size = uniqueCourse.size
  return (
    <div style={{height:"50px",width:"100%",border:"2px solid black",backgroundColor:"yellow",display:"flex",justifyContent:"space-around",alignItems:"center",marginTop:"5rem",paddingTop:"2rem",paddingBottom:"2rem"}}>
        <div>
 <div>
            <h1>Total No. of Students</h1>
        </div>
        <div>
            <h1>{data.length}</h1>
        </div>
        </div>
       <div>
        <div>
            <h1>Total No. of Courses</h1>
        </div>
        <div>
     <h1>{Size}</h1>
        </div>
       </div>

    </div>
  )
}

export default TotalNoStudent