import React, { useState } from 'react'
import { createContext } from 'react'

import { useEffect } from 'react'
export const AuthContext = createContext()
const AuthProvider = ({children}) => {  
   
 const [data, setdata] = useState([])
  async  function API(){
        const url = "http://localhost:3000/students"
        let response = await fetch(url)
        response = await response.json()
        console.log(response)
        if(response){
            setdata(response)            
        }
    }
    useEffect(()=>{
        API()
        
    },[])
  return (
    <div>
       
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>

    </div>
  )
}

export default AuthProvider